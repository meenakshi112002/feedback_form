package com.feedback.dto;

import lombok.Data;
import java.util.Map;

@Data
public class FeedbackResponseDto {
    private Map<String, String> answers; // key: questionId, value: selectedOption
    private String imageBase64;          // captured face
}
