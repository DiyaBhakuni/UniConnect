package com.uniconnect.repository;
import com.uniconnect.model.Faculty;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface FacultyRepository extends JpaRepository<Faculty,Long> { List<Faculty> findByNameContainingIgnoreCaseAndDepartmentContainingIgnoreCase(String name,String department); }
