package com.feedback.dto;

import lombok.Data;
import java.util.List;

@Data
public class DateWiseFeedbackDto {

    private String date;  // yyyy-MM-dd
    private List<AdminFeedbackResponseDto> responses;
}


