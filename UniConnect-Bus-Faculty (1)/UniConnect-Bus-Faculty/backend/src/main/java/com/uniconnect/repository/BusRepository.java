package com.uniconnect.repository;
import com.uniconnect.model.Bus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface BusRepository extends JpaRepository<Bus,Long> { List<Bus> findByRoute_DestinationContainingIgnoreCase(String destination); }
