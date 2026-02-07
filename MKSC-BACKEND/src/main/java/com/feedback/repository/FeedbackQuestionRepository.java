package com.feedback.repository;

import com.feedback.model.FeedbackQuestion;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface FeedbackQuestionRepository
        extends MongoRepository<FeedbackQuestion, String> {

    List<FeedbackQuestion> findByActiveTrue();
}
