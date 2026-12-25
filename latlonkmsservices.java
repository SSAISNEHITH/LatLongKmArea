
package com.example.LatLongKmArea.services;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.example.LatLongKmArea.dao.latlonkmsdao;
import com.example.LatLongKmArea.model.latlonkmsentity;

@Service
public class latlonkmsservices {

    private final latlonkmsdao dao;

    public latlonkmsservices(latlonkmsdao dao) {
        this.dao = dao;
    }

    public List<latlonkmsentity> searchPersons(double latitude, double longitude, double km) {

        List<latlonkmsentity> persons = dao.getAllPersons();

        return persons.stream()
                .filter(person -> {
                    double distance = calculateDistance(
                            latitude,
                            longitude,
                            person.getLatitude(),
                            person.getLongitude()
                    );

                    person.setDistance(Math.round(distance * 100.0) / 100.0);

                    return distance <= km;
                })
                .collect(Collectors.toList());
    }

    public double calculateDistance(double lat1, double lon1, double lat2, double lon2) {

        final double R = 6371;

        double latDistance = Math.toRadians(lat2 - lat1);
        double lonDistance = Math.toRadians(lon2 - lon1);

        double a = Math.sin(latDistance / 2) * Math.sin(latDistance / 2)
                + Math.cos(Math.toRadians(lat1))
                * Math.cos(Math.toRadians(lat2))
                * Math.sin(lonDistance / 2)
                * Math.sin(lonDistance / 2);

        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return R * c;
    }
}
