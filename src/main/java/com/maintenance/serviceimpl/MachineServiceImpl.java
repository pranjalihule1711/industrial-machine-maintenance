package com.maintenance.serviceimpl;
import com.maintenance.entity.*; import com.maintenance.exception.ResourceNotFoundException; import com.maintenance.repository.*; import com.maintenance.service.MachineService; import com.maintenance.enums.MachineStatus; import org.springframework.stereotype.Service; import java.util.List;
@Service public class MachineServiceImpl implements MachineService{
 private final MachineRepository repo; private final MachineTypeRepository typeRepo;
 public MachineServiceImpl(MachineRepository repo,MachineTypeRepository typeRepo){this.repo=repo;this.typeRepo=typeRepo;}
 public Machine create(Machine x){ if(repo.findByMachineCode(x.getMachineCode()).isPresent()) throw new IllegalArgumentException("Machine code already exists"); attachType(x); return repo.save(x); }
 public Machine getById(Long id){return repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Machine not found: "+id));}
 public List<Machine> getAll(){return repo.findAll();} public List<Machine> getByStatus(MachineStatus s){return repo.findByStatus(s);} public List<Machine> getByType(Long id){return repo.findByMachineTypeId(id);}
 public Machine update(Long id,Machine x){Machine o=getById(id);o.setName(x.getName());o.setMachineCode(x.getMachineCode());o.setManufacturer(x.getManufacturer());o.setModel(x.getModel());o.setLocation(x.getLocation());o.setOperatingHours(x.getOperatingHours());o.setStatus(x.getStatus());o.setCriticality(x.getCriticality());attachType(x);o.setMachineType(x.getMachineType());return repo.save(o);}
 private void attachType(Machine x){if(x.getMachineType()==null||x.getMachineType().getId()==null)throw new IllegalArgumentException("machineType.id is required");x.setMachineType(typeRepo.findById(x.getMachineType().getId()).orElseThrow(()->new ResourceNotFoundException("Machine type not found")));}
 public void delete(Long id){repo.delete(getById(id));}
}
