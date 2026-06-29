package com.maisonluxe.backend.controller;

import com.maisonluxe.backend.model.UserAccount;
import com.maisonluxe.backend.repository.UserAccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserAccountController {

    private final UserAccountRepository userRepository;

    @Autowired
    public UserAccountController(UserAccountRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping
    public ResponseEntity<List<UserAccount>> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    @PostMapping
    public ResponseEntity<?> registerUser(@RequestBody UserAccount user) {
        if (user.getId() == null || user.getId().isEmpty()) {
            user.setId("usr-" + System.currentTimeMillis());
        }
        
        Optional<UserAccount> exists = userRepository.findByEmail(user.getEmail());
        if (exists.isPresent()) {
            return ResponseEntity.badRequest().body("{\"error\": \"Email already registered\"}");
        }
        
        UserAccount saved = userRepository.save(user);
        return ResponseEntity.status(201).body(saved);
    }
}
