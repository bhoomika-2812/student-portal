package com.bhoomi.studentportal.service;

import java.util.List;

import com.bhoomi.studentportal.model.Student;
import com.bhoomi.studentportal.repository.StudentRepo;

// interface tells what to do but not how to do...
// means it can make declaration only but not implementation..
public interface StudentService {

	Student createStudent(Student s);

	Student getStudent(Integer id);

	List<Student> getAllStudents();

	Student updateStudent(Student id);

	void deleteStudent(Integer id);

}
