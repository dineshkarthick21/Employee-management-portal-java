    package com.example.Employee.management.System.Service;

    import com.example.Employee.management.System.dto.EmployeeDto;

    import java.util.List;

    public interface EmployeeService {
        EmployeeDto createEmployee(EmployeeDto employeeDto);

        EmployeeDto getEmployeeBYId(long employeeId);
        List<EmployeeDto> getAllEmployees();

        EmployeeDto updateEmployee(long employeeId ,EmployeeDto updateEmployee);

        void deleteEmployee(long employeeId);
    }
