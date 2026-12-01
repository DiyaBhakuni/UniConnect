package com.uniconnect.model;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.*;
@Entity public class FacultyClass {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @ManyToOne(optional=false) public Faculty faculty;
 @NotBlank public String subject;
 @NotBlank public String classroom;
 @NotNull @Enumerated(EnumType.STRING) @Column(columnDefinition = "varchar(20)") public DayOfWeek day;
 @NotNull public LocalTime startTime;
 @NotNull public LocalTime endTime;
 public FacultyClass(){} public FacultyClass(Faculty faculty,String subject,String room,DayOfWeek day,LocalTime from,LocalTime to){this.faculty=faculty;this.subject=subject;classroom=room;this.day=day;startTime=from;endTime=to;}
}
