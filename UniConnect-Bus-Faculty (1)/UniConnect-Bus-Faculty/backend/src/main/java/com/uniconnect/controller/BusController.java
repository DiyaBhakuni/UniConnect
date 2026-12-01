package com.uniconnect.controller;
import com.uniconnect.model.*;
import com.uniconnect.repository.*;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import java.time.LocalTime;
import java.util.*;
@RestController @RequestMapping("/api/buses") public class BusController {
 private final BusRepository buses; private final BusRouteRepository routes;private final BusScheduleRepository schedules;
 public BusController(BusRepository b,BusRouteRepository r,BusScheduleRepository s){buses=b;routes=r;schedules=s;}
 @GetMapping public List<Bus> all(@RequestParam(defaultValue="") String destination){
  if(destination.isBlank())return buses.findAll();
  String term=destination.toLowerCase();
  return buses.findAll().stream().filter(b-> b.route.source.toLowerCase().contains(term)||b.route.destination.toLowerCase().contains(term)||schedules.findByBus_IdOrderByStopOrderAsc(b.id).stream().anyMatch(s->s.stopName.toLowerCase().contains(term))).toList();
 }
 @GetMapping("/{id}/schedule") public List<BusSchedule> schedule(@PathVariable Long id){if(!buses.existsById(id))throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Bus not found");return schedules.findByBus_IdOrderByStopOrderAsc(id);}
 // Suitable buses: only stops matching destination, arriving not later than requested time.
 @GetMapping("/suitable") public List<Map<String,Object>> suitable(@RequestParam String destination,@RequestParam LocalTime arriveBy){
  List<Map<String,Object>> answer=new ArrayList<>();
  for(Bus b:buses.findAll()) for(BusSchedule s:schedules.findByBus_IdOrderByStopOrderAsc(b.id)) {
   if(s.stopName.toLowerCase().contains(destination.toLowerCase())&&!s.arrivalTime.isAfter(arriveBy)) {
    answer.add(Map.of("bus",b,"stop",s.stopName,"arrivalTime",s.arrivalTime,"departureTime",s.departureTime));break;
   }
  }
  answer.sort(Comparator.comparing(x->(LocalTime)x.get("arrivalTime")));return answer;
 }
 @GetMapping("/routes") public List<BusRoute> allRoutes(){return routes.findAll();}
 @PostMapping("/routes") public BusRoute addRoute(@Valid @RequestBody BusRoute route){return routes.save(route);}
 @PostMapping public Bus addBus(@RequestBody Bus input){
  if(input.route==null||input.route.id==null)throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"route.id is required");
  input.route=routes.findById(input.route.id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Route not found"));
  if(input.busNumber==null||input.busNumber.isBlank())throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"busNumber is required");
  return buses.save(input);
 }
 @PostMapping("/{id}/schedule") public BusSchedule addStop(@PathVariable Long id,@Valid @RequestBody BusSchedule input){
  input.bus=buses.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Bus not found"));
  if(input.departureTime.isBefore(input.arrivalTime))throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Departure before arrival");
  return schedules.save(input);
 }
 @PutMapping("/schedule/{id}") public BusSchedule updateStop(@PathVariable Long id,@Valid @RequestBody BusSchedule input){
  BusSchedule old=schedules.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Stop not found"));
  if(input.departureTime.isBefore(input.arrivalTime))throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Departure before arrival");
  old.stopName=input.stopName;old.stopOrder=input.stopOrder;old.arrivalTime=input.arrivalTime;old.departureTime=input.departureTime;return schedules.save(old);
 }
}
