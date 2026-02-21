package com.cts.ppstores.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cts.ppstores.dtos.LoginRequest;
import com.cts.ppstores.dtos.Response;
import com.cts.ppstores.dtos.UserDto;
import com.cts.ppstores.services.interfaces.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/auth")
public class AuthController {
	
	@Autowired
	private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<Response> registerUser(@RequestBody @Valid UserDto registrationRequest){
        Response response = userService.registerUser(registrationRequest);
        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/login")
    public ResponseEntity<Response> loginUser(@RequestBody @Valid LoginRequest loginRequest){
    	Response response = userService.loginUser(loginRequest);
        return ResponseEntity.ok(response);
    }
}
