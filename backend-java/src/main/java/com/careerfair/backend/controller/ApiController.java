package com.careerfair.backend.controller;

import com.careerfair.backend.model.ChatMessage;
import com.careerfair.backend.model.Resume;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArrayList;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ApiController {

    private final List<Resume> resumes = new CopyOnWriteArrayList<>();
    private final List<ChatMessage> messages = new CopyOnWriteArrayList<>();

    @PostMapping("/resume")
    public ResponseEntity<Map<String, String>> submitResume(@RequestBody Resume resume) {
        resumes.add(resume);
        return ResponseEntity.ok(Map.of("message", "Resume submitted successfully!"));
    }

    @GetMapping("/resumes")
    public List<Resume> getResumes() {
        return resumes;
    }

    @PostMapping("/chat")
    public ResponseEntity<Map<String, String>> sendChat(@RequestBody ChatMessage chatMessage) {
        messages.add(chatMessage);
        return ResponseEntity.ok(Map.of("message", "Message sent!"));
    }

    @GetMapping("/chat")
    public List<ChatMessage> getChatMessages() {
        return messages;
    }
}
