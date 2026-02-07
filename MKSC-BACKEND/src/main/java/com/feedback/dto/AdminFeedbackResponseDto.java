package com.feedback.dto;

import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Data
public class AdminFeedbackResponseDto {

    private String responseId;
    private String imageBase64;
    private LocalDateTime createdAt;
    private List<QuestionAnswerDto> responses;
}
