package com.backend.controller;

import com.backend.dto.ContactDTO;
import com.backend.model.Contact;
import com.backend.service.ContactService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/contact")
@RequiredArgsConstructor
public class ContactController {

    private final ContactService contactService;

    @PostMapping("/send")
    public ResponseEntity<?> sendMessage(
            @RequestBody ContactDTO dto
    ){

        Contact contact =
                contactService.save(dto);

        return ResponseEntity.ok(
                Map.of(
                        "message",
                        "Message sent successfully",
                        "contact",
                        contact
                )
        );
    }

    @GetMapping("/all")
    public ResponseEntity<?> getAllMessages(){

        return ResponseEntity.ok(
                Map.of(
                        "contacts",
                        contactService.getAll()
                )
        );
    }

    @PutMapping("/status/{id}")
    public ResponseEntity<?> updateStatus(
            @PathVariable String id,
            @RequestParam String status
    ){

        return ResponseEntity.ok(
                contactService.updateStatus(
                        id,
                        status
                )
        );
    }
}
