package com.feedback.controller;

import com.feedback.dto.AdminFeedbackResponseDto;
import com.feedback.dto.DateWiseFeedbackDto;
import com.feedback.dto.FeedbackResponseDto;
import com.feedback.model.FeedbackQuestion;
import com.feedback.service.FeedbackService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "http://localhost:4200")
public class FeedbackController {

    private final FeedbackService service;

    public FeedbackController(FeedbackService service) {
        this.service = service;
    }

    // ================= USER =================
    @GetMapping("/questions")
    public List<FeedbackQuestion> getQuestions() {
        return service.getActiveQuestions();
    }

    @PostMapping("/responses")
    public void saveAllResponses(@RequestBody FeedbackResponseDto dto) {
        service.saveAllResponses(dto);
    }


    // ================= ADMIN =================
    @PostMapping("/question")
    public FeedbackQuestion addQuestion(@RequestBody FeedbackQuestion q) {
        q.setActive(true);  // backend sets active automatically
        return service.saveOrUpdateQuestion(q);
    }

    @PutMapping("/question/{id}")
    public FeedbackQuestion updateQuestion(
            @PathVariable String id,
            @RequestBody FeedbackQuestion q) {
        return service.updateQuestion(id, q);
    }

    @GetMapping("/all-questions")
    public List<FeedbackQuestion> getAll() {
        return service.getAllQuestions();
    }

    @PutMapping("/question/deactivate/{id}")
    public void deactivateQuestion(@PathVariable String id) {
        service.deactivateQuestion(id);
    }

    @PutMapping("/question/reactivate/{id}")
    public void reactivateQuestion(@PathVariable String id) {
        service.reactivateQuestion(id);
    }

    // ================= ADMIN =================
    @GetMapping("/admin/responses")
    public List<AdminFeedbackResponseDto> getAllFeedbackWithDetails() {
        return service.getAllFeedbackDetails();
    }

    @GetMapping("/admin/responses/date-wise")
    public List<DateWiseFeedbackDto> getDateWiseFeedback(
            @RequestParam String from,
            @RequestParam String to) {

        return service.getDateWiseFeedbackDetails(from, to);
    }

}
