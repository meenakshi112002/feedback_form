package com.feedback.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.Map;

@Data
@Document(collection = "feedback_responses")
public class FeedbackResponse {
    @Id
    private String id;

    private Map<String, String> answers; // questionId -> selectedOption
    private String imageBase64;
    private LocalDateTime createdAt;
}
