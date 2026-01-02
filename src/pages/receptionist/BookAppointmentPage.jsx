import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import BookingForm from '../../components/receptionist/BookingForm';

const BookAppointmentPage = () => {
    return (
        <DashboardLayout role="receptionist">
            <div className="max-w-2xl mx-auto space-y-8">
                <h1 className="text-2xl font-bold text-center text-white">New Patient Registration</h1>
                <BookingForm />
            </div>
        </DashboardLayout>
    );
};

export default BookAppointmentPage;
