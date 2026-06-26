package com.backend.service;

import java.util.Random;
import com.backend.dto.LoginRequest;
import com.backend.dto.RegisterRequest;
import com.backend.model.User;
import com.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

import java.time.Instant;
import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

   private final UserRepository userRepository;
private final BCryptPasswordEncoder encoder;
private final EmailService emailService;

    public void register(RegisterRequest request) {

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("User already exists");
        }

        User user = new User();
        user.setFullname(request.getFullname());
        user.setEmail(request.getEmail());
        user.setPhoneNumber(request.getPhoneNumber());
        user.setPassword(encoder.encode(request.getPassword()));
        user.setRole(request.getRole());

        userRepository.save(user);
    }

    public User login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!encoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        // Validate role only when client explicitly sends it.
        if (request.getRole() != null && !request.getRole().isBlank()
                && !user.getRole().equalsIgnoreCase(request.getRole())) {
            throw new RuntimeException("Role mismatch");
        }

        return user;
    }

    public User getById(String userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User updateUserRole(String userId, String role) {
        User user = getById(userId);

        String normalizedRole = role == null ? "" : role.trim().toLowerCase();
        if (!normalizedRole.equals("admin") && !normalizedRole.equals("student")) {
            throw new RuntimeException("Invalid role");
        }

        user.setRole(normalizedRole);
        user.setUpdatedAt(Instant.now());

        return userRepository.save(user);
    }

  public User updateProfile(
        String userId,
        String fullName,
        String phoneNumber,
        String bio,
        String skills,
        MultipartFile profileImage,
        MultipartFile resume
) {

    try {

        User user = getById(userId);

        if (fullName != null && !fullName.isBlank()) {
            user.setFullname(fullName.trim());
        }

        if (phoneNumber != null && !phoneNumber.isBlank()) {
            user.setPhoneNumber(phoneNumber.trim());
        }

        User.Profile profile = user.getProfile();

        if (profile == null) {
            profile = new User.Profile();
        }

        if (bio != null) {
            profile.setBio(bio.trim());
        }

        if (skills != null) {
            List<String> skillList = Arrays.stream(skills.split(","))
                    .map(String::trim)
                    .filter(value -> !value.isEmpty())
                    .toList();

            profile.setSkills(skillList);
        }

        // Profile Image Upload
        if (profileImage != null && !profileImage.isEmpty()) {

            String imageFileName =
                    System.currentTimeMillis() + "_" +
                    profileImage.getOriginalFilename();

            Path imageUploadPath = Paths.get("uploads/profile");

            if (!Files.exists(imageUploadPath)) {
                Files.createDirectories(imageUploadPath);
            }

            Path imageFilePath = imageUploadPath.resolve(imageFileName);

            Files.copy(
                    profileImage.getInputStream(),
                    imageFilePath,
                    StandardCopyOption.REPLACE_EXISTING
            );

            profile.setProfilePhoto(
                    "/uploads/profile/" + imageFileName
            );
        }

        // Resume Upload
        if (resume != null && !resume.isEmpty()) {

            String resumeFileName =
                    System.currentTimeMillis() + "_" +
                    resume.getOriginalFilename();

            Path resumeUploadPath = Paths.get("uploads/resume");

            if (!Files.exists(resumeUploadPath)) {
                Files.createDirectories(resumeUploadPath);
            }

            Path resumeFilePath = resumeUploadPath.resolve(resumeFileName);

            Files.copy(
                    resume.getInputStream(),
                    resumeFilePath,
                    StandardCopyOption.REPLACE_EXISTING
            );

            profile.setResume(
                    "/uploads/resume/" + resumeFileName
            );

            profile.setResumeOriginalName(
                    resume.getOriginalFilename()
            );
        }

        user.setProfile(profile);
        user.setUpdatedAt(Instant.now());

        return userRepository.save(user);

    } catch (Exception e) {
        throw new RuntimeException("Profile update failed", e);
    }}
public void sendOtp(String email){
    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    String otp = String.format("%06d",
            new Random().nextInt(999999));

    user.setOtp(otp);
    user.setOtpExpiry(
            Instant.now().plusSeconds(300)
    );

    userRepository.save(user);

    emailService.sendOtpEmail(
            email,
            otp
    );
}
public boolean verifyOtp(
        String email,
        String otp
) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    return user.getOtp() != null
            && user.getOtp().equals(otp)
            && user.getOtpExpiry() != null
            && user.getOtpExpiry().isAfter(
                    Instant.now()
            );
}

public void resetPassword(
String email,
String otp,
String newPassword
) {

System.out.println("EMAIL = " + email);
System.out.println("OTP = " + otp);

User user = userRepository.findByEmail(email)
        .orElseThrow(() -> new RuntimeException("User not found"));

System.out.println("DB OTP = " + user.getOtp());
System.out.println("DB OTP EXPIRY = " + user.getOtpExpiry());

if (!verifyOtp(email, otp)) {
    throw new RuntimeException("Invalid OTP");
}

user.setPassword(
        encoder.encode(newPassword)
);

user.setOtp(null);
user.setOtpExpiry(null);

userRepository.save(user);

}}
