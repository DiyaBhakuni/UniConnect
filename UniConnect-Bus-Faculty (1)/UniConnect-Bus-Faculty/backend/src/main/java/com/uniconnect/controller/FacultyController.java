package com.uniconnect.controller;
import com.uniconnect.model.*;
import com.uniconnect.repository.*;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import java.time.*;
import java.util.*;
@RestController @RequestMapping("/api/faculty") public class FacultyController {
 private final FacultyRepository faculty;private final FacultyClassRepository classes;
 public FacultyController(FacultyRepository f,FacultyClassRepository c){faculty=f;classes=c;}
 @GetMapping public List<Faculty> search(@RequestParam(defaultValue="") String name,@RequestParam(defaultValue="") String department){return faculty.findByNameContainingIgnoreCaseAndDepartmentContainingIgnoreCase(name,department);}
 @GetMapping("/{id}/timetable") public List<FacultyClass> timetable(@PathVariable Long id){get(id);return classes.findByFaculty_IdOrderByDayAscStartTimeAsc(id);}
 @GetMapping("/{id}/availability") public Map<String,Object> availability(@PathVariable Long id,@RequestParam DayOfWeek day,@RequestParam LocalTime time){
  Faculty f=get(id);
  Optional<FacultyClass> busy=classes.findByFaculty_IdOrderByDayAscStartTimeAsc(id).stream().filter(c->c.day==day&&!time.isBefore(c.startTime)&&time.isBefore(c.endTime)).findFirst();
  Map<String,Object> result=new LinkedHashMap<>();result.put("faculty",f);result.put("day",day);result.put("time",time);
  result.put("status",busy.isPresent()?"Busy / In Class":"Available according to timetable");busy.ifPresent(c->result.put("scheduledClass",c));return result;
 }
 @PostMapping public Faculty add(@Valid @RequestBody Faculty f){return faculty.save(f);}
 @PostMapping("/{id}/timetable") public FacultyClass addClass(@PathVariable Long id,@Valid @RequestBody FacultyClass input){
  input.faculty=get(id);
  if(!input.startTime.isBefore(input.endTime))throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Start time must precede end time");
  boolean conflict=classes.findByFaculty_IdOrderByDayAscStartTimeAsc(id).stream().anyMatch(c->c.day==input.day&&input.startTime.isBefore(c.endTime)&&c.startTime.isBefore(input.endTime));
  if(conflict)throw new ResponseStatusException(HttpStatus.CONFLICT,"Faculty has an overlapping class");return classes.save(input);
 }
 private Faculty get(Long id){return faculty.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Faculty not found"));}
}
