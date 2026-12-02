package com.maintenance.controller;
import com.maintenance.entity.MachineType; import com.maintenance.service.MachineTypeService; import jakarta.validation.Valid; import org.springframework.http.HttpStatus; import org.springframework.web.bind.annotation.*; import java.util.List;
@RestController @RequestMapping("/api/machine-types")
public class MachineTypeController{private final MachineTypeService s;public MachineTypeController(MachineTypeService s){this.s=s;}
@GetMapping public List<MachineType> all(){return s.getAll();}@GetMapping("/{id}") public MachineType one(@PathVariable Long id){return s.getById(id);}@PostMapping @ResponseStatus(HttpStatus.CREATED) public MachineType create(@Valid @RequestBody MachineType x){return s.create(x);}@PutMapping("/{id}") public MachineType update(@PathVariable Long id,@Valid @RequestBody MachineType x){return s.update(id,x);}@DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){s.delete(id);}}
