package com.backend.service;

import com.backend.dto.ContactDTO;
import com.backend.model.Contact;
import com.backend.repository.ContactRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ContactService {

    private final ContactRepository contactRepository;

    public Contact save(ContactDTO dto){

        Contact contact = new Contact();

        contact.setName(dto.getName());
        contact.setEmail(dto.getEmail());
        contact.setMessage(dto.getMessage());

        return contactRepository.save(contact);
    }

    public List<Contact> getAll(){
        return contactRepository.findAll();
    }

    public Contact updateStatus(String id,String status){

        Contact contact =
                contactRepository.findById(id)
                        .orElseThrow();

        contact.setStatus(status);

        return contactRepository.save(contact);
    }
}