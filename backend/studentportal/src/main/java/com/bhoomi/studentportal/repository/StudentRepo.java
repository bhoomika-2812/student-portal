package com.bhoomi.studentportal.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bhoomi.studentportal.model.Student;

public interface StudentRepo extends JpaRepository<Student, Integer> {

}
