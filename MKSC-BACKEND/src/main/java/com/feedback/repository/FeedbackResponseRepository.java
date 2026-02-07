package com.feedback.repository;

import com.feedback.model.FeedbackResponse;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface FeedbackResponseRepository
        extends MongoRepository<FeedbackResponse, String> {

    List<FeedbackResponse> findByCreatedAtBetween(
            LocalDateTime from,
            LocalDateTime to
    );
}
