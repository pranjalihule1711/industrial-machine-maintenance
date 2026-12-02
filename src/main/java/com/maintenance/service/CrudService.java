package com.maintenance.service;
import java.util.List;
public interface CrudService<T>{ T create(T t); T getById(Long id); List<T> getAll(); T update(Long id,T t); void delete(Long id); }
