package com.uniconnect.repository;
import com.uniconnect.model.BusRoute;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface BusRouteRepository extends JpaRepository<BusRoute,Long> {  }
