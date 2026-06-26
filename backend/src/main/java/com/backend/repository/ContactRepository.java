package com.backend.repository;

import com.backend.model.Contact;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ContactRepository
        extends MongoRepository<Contact,String> {
}