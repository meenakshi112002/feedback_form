package com.feedback.service;

import com.feedback.dto.DateWiseFeedbackDto;
import com.feedback.dto.FeedbackResponseDto;
import com.feedback.model.FeedbackQuestion;
import com.feedback.model.FeedbackResponse;
import com.feedback.repository.FeedbackQuestionRepository;
import com.feedback.repository.FeedbackResponseRepository;
import org.springframework.stereotype.Service;
import com.feedback.dto.AdminFeedbackResponseDto;
import com.feedback.dto.QuestionAnswerDto;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.List;
import java.util.stream.Collectors;


@Service
public class FeedbackService {

    private final FeedbackQuestionRepository questionRepo;
    private final FeedbackResponseRepository responseRepo;

    public FeedbackService(FeedbackQuestionRepository questionRepo,
                           FeedbackResponseRepository responseRepo) {
        this.questionRepo = questionRepo;
        this.responseRepo = responseRepo;
    }

    // ================= USER =================
    public List<FeedbackQuestion> getActiveQuestions() {
        return questionRepo.findByActiveTrue()
                .stream()
                .limit(10)
                .toList();
    }

    public void saveAllResponses(FeedbackResponseDto dto) {
        FeedbackResponse response = new FeedbackResponse();
        response.setAnswers(dto.getAnswers());   // Map of questionId -> option
        response.setImageBase64(dto.getImageBase64());
        response.setCreatedAt(LocalDateTime.now());
        responseRepo.save(response);
    }


    // ================= ADMIN =================
    public FeedbackQuestion saveOrUpdateQuestion(FeedbackQuestion q) {
        return questionRepo.save(q);
    }

    public List<FeedbackQuestion> getAllQuestions() {
        return questionRepo.findAll();
    }

    public FeedbackQuestion updateQuestion(String id, FeedbackQuestion updated) {
        return questionRepo.findById(id).map(existing -> {
            existing.setQuestion(updated.getQuestion());
            existing.setOptions(updated.getOptions());
            return questionRepo.save(existing);
        }).orElseThrow(() -> new RuntimeException("Question not found"));
    }

    public void deactivateQuestion(String id) {
        questionRepo.findById(id).ifPresent(q -> {
            q.setActive(false);
            questionRepo.save(q);
        });
    }

    public void reactivateQuestion(String id) {
        questionRepo.findById(id).ifPresent(q -> {
            q.setActive(true);
            questionRepo.save(q);
        });
    }

    public List<AdminFeedbackResponseDto> getAllFeedbackDetails() {

        List<FeedbackResponse> allResponses = responseRepo.findAll();
        List<FeedbackQuestion> allQuestions = questionRepo.findAll();

        // Map for fast lookup: questionId -> questionText
        Map<String, String> questionMap = allQuestions.stream()
                .collect(Collectors.toMap(
                        FeedbackQuestion::getId,
                        FeedbackQuestion::getQuestion
                ));

        return allResponses.stream().map(response -> {

            AdminFeedbackResponseDto dto = new AdminFeedbackResponseDto();
            dto.setResponseId(response.getId());
            dto.setImageBase64(response.getImageBase64());

            List<QuestionAnswerDto> qaList =
                    response.getAnswers().entrySet().stream().map(entry -> {

                        QuestionAnswerDto qa = new QuestionAnswerDto();
                        qa.setQuestionId(entry.getKey());
                        qa.setQuestion(questionMap.get(entry.getKey()));
                        qa.setAnswer(entry.getValue());
                        return qa;

                    }).toList();

            dto.setResponses(qaList);
            return dto;

        }).toList();
    }

    public List<DateWiseFeedbackDto> getDateWiseFeedbackDetails(
            String from,
            String to) {

        LocalDateTime startDate = LocalDateTime.parse(from + "T00:00:00");
        LocalDateTime endDate   = LocalDateTime.parse(to + "T23:59:59");

        List<FeedbackResponse> responses =
                responseRepo.findByCreatedAtBetween(startDate, endDate);

        List<FeedbackQuestion> questions = questionRepo.findAll();

        Map<String, String> questionMap = questions.stream()
                .collect(Collectors.toMap(
                        FeedbackQuestion::getId,
                        FeedbackQuestion::getQuestion
                ));

        DateTimeFormatter formatter =
                DateTimeFormatter.ofPattern("yyyy-MM-dd");

        Map<String, List<AdminFeedbackResponseDto>> grouped =
                responses.stream().map(response -> {

                    AdminFeedbackResponseDto dto =
                            new AdminFeedbackResponseDto();

                    dto.setResponseId(response.getId());
                    dto.setImageBase64(response.getImageBase64());
                    dto.setCreatedAt(response.getCreatedAt());

                    List<QuestionAnswerDto> qaList =
                            response.getAnswers().entrySet().stream().map(entry -> {

                                QuestionAnswerDto qa =
                                        new QuestionAnswerDto();

                                qa.setQuestionId(entry.getKey());
                                qa.setQuestion(questionMap.get(entry.getKey()));
                                qa.setAnswer(entry.getValue());
                                return qa;

                            }).toList();

                    dto.setResponses(qaList);
                    return dto;

                }).collect(Collectors.groupingBy(
                        dto -> dto.getCreatedAt().format(formatter)
                ));

        return grouped.entrySet().stream()
                .map(entry -> {
                    DateWiseFeedbackDto dto =
                            new DateWiseFeedbackDto();

                    dto.setDate(entry.getKey());
                    dto.setResponses(
                            entry.getValue().stream()
                                    .sorted(Comparator.comparing(
                                            AdminFeedbackResponseDto::getCreatedAt
                                    ).reversed())
                                    .toList()
                    );
                    return dto;
                })
                .sorted(Comparator.comparing(
                        DateWiseFeedbackDto::getDate
                ).reversed())
                .toList();
    }

}
