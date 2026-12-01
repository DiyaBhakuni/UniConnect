package com.uniconnect.model;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
@Entity public class Faculty {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @NotBlank public String name;
 @NotBlank public String department;
 @NotBlank public String designation;
 public String subjects;
 @Email public String officialEmail;
 public Faculty(){} public Faculty(String name,String department,String designation,String subjects,String email){this.name=name;this.department=department;this.designation=designation;this.subjects=subjects;this.officialEmail=email;}
}
