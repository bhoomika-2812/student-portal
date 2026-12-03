package com.bhoomi.studentportal.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bhoomi.studentportal.model.Student;
import com.bhoomi.studentportal.repository.StudentRepo;

@Service
public class StudentServiceImpl implements StudentService {

	@Autowired
	StudentRepo studentRepo;

	@Override
	public Student createStudent(Student s) {
		return studentRepo.save(s);
	}

	@Override
	public Student getStudent(Integer id) {
		return studentRepo.findById(id).orElseThrow();
	}

	@Override
	public List<Student> getAllStudents() {
		return studentRepo.findAll();
	}

	@Override
	public Student updateStudent(Student s) {
		return studentRepo.save(s);
	}

	@Override
	public void deleteStudent(Integer id) {
		studentRepo.deleteById(id);

	}

}
