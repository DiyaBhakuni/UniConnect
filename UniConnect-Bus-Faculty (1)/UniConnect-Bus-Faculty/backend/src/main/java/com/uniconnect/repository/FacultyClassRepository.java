package com.uniconnect.repository;
import com.uniconnect.model.FacultyClass;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface FacultyClassRepository extends JpaRepository<FacultyClass,Long> { List<FacultyClass> findByFaculty_IdOrderByDayAscStartTimeAsc(Long facultyId); }
