package com.feedback.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Data
@NoArgsConstructor        // 👈 REQUIRED
@AllArgsConstructor       // 👈 optional but recommended
@Document(collection = "feedback_questions")
public class FeedbackQuestion {

    @Id
    private String id;

    private String question;
    private List<String> options;
    private boolean active;
}
