package com.maintenance.serviceimpl;
import com.maintenance.entity.Technician; import com.maintenance.exception.ResourceNotFoundException; import com.maintenance.repository.TechnicianRepository; import com.maintenance.service.TechnicianService; import org.springframework.stereotype.Service; import java.util.List;
@Service public class TechnicianServiceImpl implements TechnicianService{
 private final TechnicianRepository repo; public TechnicianServiceImpl(TechnicianRepository repo){this.repo=repo;}
 public Technician create(Technician x){return repo.save(x);} public Technician getById(Long id){return repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Technician not found: "+id));}
 public List<Technician> getAll(){return repo.findAll();} public List<Technician> getAvailable(){return repo.findByAvailableTrue();}
 public Technician update(Long id,Technician x){Technician o=getById(id);o.setName(x.getName());o.setSpecialization(x.getSpecialization());o.setEmail(x.getEmail());o.setPhone(x.getPhone());o.setAvailable(x.isAvailable());return repo.save(o);} public void delete(Long id){repo.delete(getById(id));}
}
