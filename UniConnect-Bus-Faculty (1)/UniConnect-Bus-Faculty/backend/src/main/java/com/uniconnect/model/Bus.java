package com.uniconnect.model;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
@Entity public class Bus {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @NotBlank @Column(nullable=false,unique=true) public String busNumber;
 @ManyToOne(optional=false) public BusRoute route;
 public Bus(){} public Bus(String number,BusRoute route){this.busNumber=number;this.route=route;}
}
