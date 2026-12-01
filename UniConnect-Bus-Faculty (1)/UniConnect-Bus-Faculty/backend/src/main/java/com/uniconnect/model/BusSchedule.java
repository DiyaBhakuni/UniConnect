package com.uniconnect.model;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalTime;
@Entity public class BusSchedule {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @ManyToOne(optional=false) public Bus bus;
 @NotBlank public String stopName;
 @NotNull public Integer stopOrder;
 @NotNull public LocalTime arrivalTime;
 @NotNull public LocalTime departureTime;
 public BusSchedule(){} public BusSchedule(Bus bus,String stop,int order,LocalTime arrive,LocalTime depart){this.bus=bus;stopName=stop;stopOrder=order;arrivalTime=arrive;departureTime=depart;}
}
