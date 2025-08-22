import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import apiClient from '../../api/apiClient';

const StudentForm = () => {
    const navigate = useNavigate();
    const { studentId } = useParams();
    const [standards, setStandards] = useState([]);
    const [standardId, setStandardId] = useState('');

    const handleStandardChange = (e) => {
        const selectedValue = e.target.value;
        const selectedStandard = standards.find((std) => std.id === parseInt(selectedValue));

        if (selectedStandard) {
            setStandard(selectedStandard.standard_name);
            setStandardId(selectedStandard.id);
        }
    };

    // State variables for the form data
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [gender, setGender] = useState('');
    const [dob, setDob] = useState('');
    const [bloodGroup, setBloodGroup] = useState('');
    const [nationality, setNationality] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [admissionNumber, setAdmissionNumber] = useState('');
    const [admissionDate, setAdmissionDate] = useState('');
    const [standard, setStandard] = useState('');
    const [section, setSection] = useState('');
    const [rollNumber, setRollNumber] = useState('');
    const [academicYear, setAcademicYear] = useState('');
    const [fatherName, setFatherName] = useState('');
    const [motherName, setMotherName] = useState('');
    const [parentOccupation, setParentOccupation] = useState('');

    useEffect(() => {
        if (studentId) {
            const fetchStudentData = async () => {
                try {
                    const response = await apiClient.post('admin/student', { studentId });
                    const student = response.data.student;
                    
                    if (student) {
                        setFirstName(student.first_name);
                        setLastName(student.last_name);
                        setGender(student.gender);
                        setDob(student.date_of_birth);
                        setBloodGroup(student.blood_group);
                        setNationality(student.nationality);
                        setPhoneNumber(student.phone_number);
                        setEmail(student.email);
                        setAddress(student.address);
                        setCity(student.city);
                        setState(student.state);
                        setPostalCode(student.postal_code);
                        setAdmissionNumber(student.admission_number);
                        setAdmissionDate(student.admission_date);
                        setStandard(student.class);
                        setSection(student.section);
                        setRollNumber(student.roll_number);
                        setAcademicYear(student.academic_year);
                        setFatherName(student.father_name);
                        setMotherName(student.mother_name);
                        setParentOccupation(student.parent_occupation);
                    }
                } catch (error) {
                    console.error('Error fetching student:', error);
                }
            };
            fetchStudentData();
        }
    }, [studentId]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const studentData = {
            first_name: firstName,
            last_name: lastName,
            gender,
            date_of_birth: dob,
            blood_group: bloodGroup,
            nationality,
            phone_number: phoneNumber,
            email,
            address,
            city,
            state,
            postal_code: postalCode,
            admission_number: admissionNumber,
            admission_date: admissionDate,
            class: standard,
            section,
            roll_number: rollNumber,
            academic_year: academicYear,
            father_name: fatherName,
            mother_name: motherName,
            parent_occupation: parentOccupation,
            standard_id: standardId,
        };

        try {
            const endpoint = studentId ? 'admin/edit_student' : 'admin/add_student';
            const method = studentId ? 'put' : 'post';
            
            const response = await apiClient[method](endpoint, studentId ? { ...studentData, studentId } : studentData);
            
            if (response.data.success) {
                alert('Student saved successfully');
                navigate('/admin/student-details');
            } else {
                alert('Error: ' + response.data.message);
            }
        } catch (err) {
            console.error(err);
            alert('Error saving student');
        }
    };

    const handleCancelClick = () => {
        navigate(-1);
    };

    useEffect(() => {
        const fetchStandards = async () => {
            try {
                const response = await apiClient.get('admin/standards');
                setStandards(response.data.data);
            } catch (error) {
                console.error('Error fetching standards:', error);
            }
        };
        fetchStandards();
    }, []);

    return (
        <div className="container mt-4">
        <div className="card p-4 shadow">
            <h4 className="mb-4">Add New Student</h4>
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label>First Name</label>
                        <input type="text" className="form-control" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Last Name</label>
                        <input type="text" className="form-control" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Gender</label>
                        <select className="form-control" value={gender} onChange={(e) => setGender(e.target.value)}>
                            <option value="">Select</option>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Date of Birth</label>
                        <input type="date" className="form-control" value={dob} onChange={(e) => setDob(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Blood Group</label>
                        <input type="text" className="form-control" value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Nationality</label>
                        <input type="text" className="form-control" value={nationality} onChange={(e) => setNationality(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Phone Number</label>
                        <input type="text" className="form-control" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Email</label>
                        <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Address</label>
                        <input type="text" className="form-control" value={address} onChange={(e) => setAddress(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>City</label>
                        <input type="text" className="form-control" value={city} onChange={(e) => setCity(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>State</label>
                        <input type="text" className="form-control" value={state} onChange={(e) => setState(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Postal Code</label>
                        <input type="text" className="form-control" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Admission Number</label>
                        <input type="text" className="form-control" value={admissionNumber} onChange={(e) => setAdmissionNumber(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Admission Date</label>
                        <input type="date" className="form-control" value={admissionDate} onChange={(e) => setAdmissionDate(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Standard</label>
                        <select
                            className="form-control"
                            value={standardId}
                            onChange={handleStandardChange}
                        >
                            <option value="">Select a standard</option>
                            {standards.map((std, i) => (
                                <option key={i} value={std.id}>
                                    {std.standard_name} {/* Assuming the 'std' object has 'id' and 'class' properties */}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Section</label>
                        <input type="text" className="form-control" value={section} onChange={(e) => setSection(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Roll Number</label>
                        <input type="text" className="form-control" value={rollNumber} onChange={(e) => setRollNumber(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Academic Year</label>
                        <input type="text" className="form-control" value={academicYear} onChange={(e) => setAcademicYear(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Father's Name</label>
                        <input type="text" className="form-control" value={fatherName} onChange={(e) => setFatherName(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Mother's Name</label>
                        <input type="text" className="form-control" value={motherName} onChange={(e) => setMotherName(e.target.value)} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Parent's Occupation</label>
                        <input type="text" className="form-control" value={parentOccupation} onChange={(e) => setParentOccupation(e.target.value)} />
                    </div>
                </div>
                <div className="text-center mt-3 d-flex justify-content-center">
                    <button type="button" className="btn btn-primary px-5" onClick={handleCancelClick}>Cancel</button>
                    <button type="submit" className="btn btn-primary px-5 ms-3">Save</button>
                </div>
            </form>
        </div>
    </div>
    );
};

export default StudentForm;