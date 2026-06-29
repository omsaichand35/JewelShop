package com.maisonluxe.backend.controller;

import com.maisonluxe.backend.model.Feedback;
import com.maisonluxe.backend.repository.FeedbackRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "*")
public class FeedbackController {

    private final FeedbackRepository feedbackRepository;

    @Autowired
    public FeedbackController(FeedbackRepository feedbackRepository) {
        this.feedbackRepository = feedbackRepository;
    }

    @GetMapping
    public ResponseEntity<List<Feedback>> getAllFeedback() {
        return ResponseEntity.ok(feedbackRepository.findAll());
    }

    @PostMapping
    public ResponseEntity<Feedback> createFeedback(@RequestBody Feedback feedback) {
        if (feedback.getId() == null || feedback.getId().isEmpty()) {
            feedback.setId("fb-" + System.currentTimeMillis());
        }
        Feedback saved = feedbackRepository.save(feedback);
        return ResponseEntity.status(201).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Feedback> updateFeedback(
            @PathVariable String id, 
            @RequestBody Feedback updatedDetails) {
        Optional<Feedback> feedbackOpt = feedbackRepository.findById(id);
        if (feedbackOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        Feedback existing = feedbackOpt.get();
        existing.setCustomerName(updatedDetails.getCustomerName());
        existing.setCustomerEmail(updatedDetails.getCustomerEmail());
        existing.setRating(updatedDetails.getRating());
        existing.setReview(updatedDetails.getReview());
        existing.setImageUrl(updatedDetails.getImageUrl());
        existing.setSuggestions(updatedDetails.getSuggestions());
        existing.setStatus(updatedDetails.getStatus());
        existing.setReply(updatedDetails.getReply());
        existing.setDate(updatedDetails.getDate());

        Feedback saved = feedbackRepository.save(existing);
        return ResponseEntity.ok(saved);
    }
}
