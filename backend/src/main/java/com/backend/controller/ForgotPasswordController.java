package com.backend.controller;

import com.backend.dto.ForgotPasswordRequest;
import com.backend.dto.ResetPasswordRequest;
import com.backend.dto.VerifyOtpRequest;
import com.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/user")
@RequiredArgsConstructor
public class ForgotPasswordController {

private final UserService userService;

@PostMapping("/send-otp")
public ResponseEntity<?> sendOtp(
        @RequestBody ForgotPasswordRequest request
) {

    userService.sendOtp(request.getEmail());

    return ResponseEntity.ok(
            Map.of(
                    "message",
                    "OTP sent successfully"
            )
    );
}

@PostMapping("/verify-otp")
public ResponseEntity<?> verifyOtp(
        @RequestBody VerifyOtpRequest request
) {

    boolean valid = userService.verifyOtp(
            request.getEmail(),
            request.getOtp()
    );

    return ResponseEntity.ok(
            Map.of(
                    "valid",
                    valid
            )
    );
}

@PostMapping("/reset-password")
public ResponseEntity<?> resetPassword(
        @RequestBody ResetPasswordRequest request
) {

    userService.resetPassword(
            request.getEmail(),
            request.getOtp(),
            request.getNewPassword()
    );

    return ResponseEntity.ok(
            Map.of(
                    "message",
                    "Password changed successfully"
            )
    );
}



}
