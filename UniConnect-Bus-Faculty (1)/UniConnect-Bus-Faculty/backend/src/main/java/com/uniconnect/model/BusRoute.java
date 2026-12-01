package com.uniconnect.model;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
@Entity public class BusRoute {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @NotBlank @Column(nullable=false,unique=true) public String routeCode;
 @NotBlank public String source;
 @NotBlank public String destination;
 public BusRoute(){} public BusRoute(String code,String from,String to){routeCode=code;source=from;destination=to;}
}
