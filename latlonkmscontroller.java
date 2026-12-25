
package com.example.LatLongKmArea.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.LatLongKmArea.model.latlonkmsentity;
import com.example.LatLongKmArea.services.latlonkmsservices;
@CrossOrigin(origins = "*")
@RestController
public class latlonkmscontroller {

    private final latlonkmsservices latlonkmsservices;

    public latlonkmscontroller(latlonkmsservices latlonkmsservices) {
        this.latlonkmsservices = latlonkmsservices;
    }

    @GetMapping("/search")
    public List<latlonkmsentity> searchPersons(
            @RequestParam double latitude,
            @RequestParam double longitude,
            @RequestParam double km) {

        return latlonkmsservices.searchPersons(latitude, longitude, km);
    }
}
