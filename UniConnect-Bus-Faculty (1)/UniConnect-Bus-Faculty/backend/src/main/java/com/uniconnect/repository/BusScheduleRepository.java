package com.uniconnect.repository;
import com.uniconnect.model.BusSchedule;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface BusScheduleRepository extends JpaRepository<BusSchedule,Long> { List<BusSchedule> findByBus_IdOrderByStopOrderAsc(Long busId); }
