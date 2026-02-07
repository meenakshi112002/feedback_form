package com.feedback.dto;

import lombok.Data;

@Data
public class QuestionAnswerDto {
    private String questionId;
    private String question;
    private String answer;
}
