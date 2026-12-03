package com.bhoomi.studentportal.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bhoomi.studentportal.model.Student;
import com.bhoomi.studentportal.service.StudentService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/student")
public class StudentController {

	@Autowired
	StudentService studentService;

	@PostMapping("/CreateStudent")
	Student createStudent(@RequestBody Student s) {
		return studentService.createStudent(s);
	}

	@GetMapping("/getAllStudents")
	List<Student> getAllStudents() {
		return studentService.getAllStudents();

	}

	@GetMapping("/getStudent/{sid}")
	Student getStudent(@PathVariable Integer sid) {
		return studentService.getStudent(sid);

	}

	@DeleteMapping("/deleteStudent/{sid}")
	String deleteStudent(@PathVariable Integer sid) {
		studentService.deleteStudent(sid);
		return "Deleted Student with " + sid + "Successfully";
	}

	@PutMapping("/updateStudent/{sid}")
	Student updateStudent(@PathVariable Integer sid, @RequestBody Student s) {

		Student studentFromDB = getStudent(sid);

		studentFromDB.setAge(s.getAge());
		studentFromDB.setCity(s.getCity());
		studentFromDB.setFirstname(s.getFirstname());
		studentFromDB.setLastname(s.getLastname());
		studentFromDB.setTotalmarks(s.getTotalmarks());

		return studentService.updateStudent(studentFromDB);

	}
}
