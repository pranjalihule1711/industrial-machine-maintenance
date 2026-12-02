package com.maintenance.serviceimpl;
import com.maintenance.entity.MachineType; import com.maintenance.exception.ResourceNotFoundException; import com.maintenance.repository.MachineTypeRepository; import com.maintenance.service.MachineTypeService; import org.springframework.stereotype.Service; import java.util.List;
@Service public class MachineTypeServiceImpl implements MachineTypeService{
 private final MachineTypeRepository repo; public MachineTypeServiceImpl(MachineTypeRepository repo){this.repo=repo;}
 public MachineType create(MachineType x){return repo.save(x);} public MachineType getById(Long id){return repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Machine type not found: "+id));}
 public List<MachineType> getAll(){return repo.findAll();} public MachineType update(Long id,MachineType x){MachineType old=getById(id);old.setName(x.getName());old.setDescription(x.getDescription());return repo.save(old);} public void delete(Long id){repo.delete(getById(id));}
}
