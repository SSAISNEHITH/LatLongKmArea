
package com.example.LatLongKmArea.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.LatLongKmArea.model.latlonkmsentity;

@Repository
public interface latlongkmsrepository extends JpaRepository<latlonkmsentity, Long> {

}
