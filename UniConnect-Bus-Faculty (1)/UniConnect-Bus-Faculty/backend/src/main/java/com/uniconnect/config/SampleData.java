package com.uniconnect.config;
import com.uniconnect.model.*;
import com.uniconnect.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.time.*;
@Configuration public class SampleData {
 @Bean CommandLineRunner seed(BusRepository buses,BusRouteRepository routes,BusScheduleRepository stops,FacultyRepository faculty,FacultyClassRepository classes){return args->{
  if(routes.count()==0 && buses.count()==0){
   BusRoute r=routes.save(new BusRoute("R-01","Campus","Clock Tower"));Bus b=buses.save(new Bus("DEMO-01",r));
   stops.save(new BusSchedule(b,"Campus",1,LocalTime.of(8,0),LocalTime.of(8,5)));
   stops.save(new BusSchedule(b,"ISBT",2,LocalTime.of(8,25),LocalTime.of(8,27)));
   stops.save(new BusSchedule(b,"Clock Tower",3,LocalTime.of(8,50),LocalTime.of(8,50)));
   BusRoute r2=routes.save(new BusRoute("R-02","Campus","Railway Station"));Bus b2=buses.save(new Bus("DEMO-02",r2));
   stops.save(new BusSchedule(b2,"Campus",1,LocalTime.of(9,0),LocalTime.of(9,5)));
   stops.save(new BusSchedule(b2,"Railway Station",2,LocalTime.of(9,40),LocalTime.of(9,40)));
  }
  if(faculty.count()==0){
   Faculty f=faculty.save(new Faculty("Demo Faculty A","Computer Applications","Assistant Professor","Java, DBMS",null));
   classes.save(new FacultyClass(f,"Java","Room 201",DayOfWeek.MONDAY,LocalTime.of(10,0),LocalTime.of(11,0)));
   classes.save(new FacultyClass(f,"DBMS","Lab 2",DayOfWeek.TUESDAY,LocalTime.of(11,0),LocalTime.of(12,0)));
   Faculty g=faculty.save(new Faculty("Demo Faculty B","Management","Professor","Business Studies",null));
   classes.save(new FacultyClass(g,"Business Studies","Room 305",DayOfWeek.MONDAY,LocalTime.of(12,0),LocalTime.of(13,0)));
  }
 };}
}
