
package com.example.LatLongKmArea.dao;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.LatLongKmArea.model.latlonkmsentity;
import com.example.LatLongKmArea.repository.latlongkmsrepository;

@Component
public class latlonkmsdao {

    private final latlongkmsrepository repository;

    public latlonkmsdao(latlongkmsrepository repository) {
        this.repository = repository;
    }

    public List<latlonkmsentity> getAllPersons() {
        return repository.findAll();
    }
}
