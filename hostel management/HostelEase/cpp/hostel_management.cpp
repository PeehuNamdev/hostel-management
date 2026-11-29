/*
 * HostelEase - Basic Console Complaint Management Demonstration
 * A standalone, beginner-friendly C++ program demonstrating:
 *   - Structures
 *   - Variables and Arrays
 *   - Functions
 *   - If-else conditions
 *   - Loops (do-while and for)
 *   - Switch statements
 *   - Basic user input and output
 */

#include <iostream>
#include <string>
using namespace std;

const int MAX_COMPLAINTS = 50;

// Structure to store details of a hostel complaint
struct Complaint {
    int id;
    string studentName;
    string roomNumber;
    string category;
    string description;
    string status;
};

// Function prototypes
void showMenu();
string chooseCategory(int categoryChoice);
void addComplaint(Complaint complaints[], int &count, int &nextId);
void displayComplaints(const Complaint complaints[], int count);

int main() {
    Complaint complaints[MAX_COMPLAINTS];
    int complaintCount = 0;
    int nextComplaintId = 1001;
    int choice;

    cout << "==============================================\n";
    cout << "   HostelEase - Console Complaint Manager\n";
    cout << "==============================================\n";

    // Main menu loop
    do {
        showMenu();
        cout << "Enter your choice (1-3): ";
        cin >> choice;

        // Handle invalid non-numeric input safely
        if (cin.fail()) {
            cin.clear();
            cin.ignore(1000, '\n');
            cout << "\nInvalid input! Please enter a number between 1 and 3.\n";
            continue;
        }

        switch (choice) {
            case 1:
                addComplaint(complaints, complaintCount, nextComplaintId);
                break;

            case 2:
                displayComplaints(complaints, complaintCount);
                break;

            case 3:
                cout << "\nThank you for using HostelEase Console Demo. Goodbye!\n";
                break;

            default:
                cout << "\nInvalid choice! Please select 1, 2, or 3.\n";
        }
    } while (choice != 3);

    return 0;
}

// Display the main menu options
void showMenu() {
    cout << "\n--- Main Menu ---\n";
    cout << "1. Add a Complaint\n";
    cout << "2. Display All Complaints\n";
    cout << "3. Exit\n";
}

// Convert numeric category choice into a category name using switch
string chooseCategory(int categoryChoice) {
    switch (categoryChoice) {
        case 1:
            return "Electricity";
        case 2:
            return "Water supply";
        case 3:
            return "Cleaning";
        case 4:
            return "Food quality";
        case 5:
            return "Wi-Fi";
        default:
            return "Other";
    }
}

// Add a new complaint to the array
void addComplaint(Complaint complaints[], int &count, int &nextId) {
    if (count >= MAX_COMPLAINTS) {
        cout << "\nComplaint storage is full! Cannot add more complaints.\n";
        return;
    }

    Complaint newComplaint;
    newComplaint.id = nextId;
    nextId++;

    cin.ignore(1000, '\n'); // Clear newline before getline

    cout << "\nEnter Student Name: ";
    getline(cin, newComplaint.studentName);

    cout << "Enter Room Number: ";
    getline(cin, newComplaint.roomNumber);

    cout << "\nSelect Complaint Category:\n";
    cout << "  1. Electricity\n";
    cout << "  2. Water supply\n";
    cout << "  3. Cleaning\n";
    cout << "  4. Food quality\n";
    cout << "  5. Wi-Fi\n";
    cout << "  6. Other\n";
    cout << "Enter category number (1-6): ";

    int catChoice;
    cin >> catChoice;
    if (cin.fail() || catChoice < 1 || catChoice > 6) {
        cin.clear();
        cin.ignore(1000, '\n');
        catChoice = 6; // Default to Other
    } else {
        cin.ignore(1000, '\n');
    }

    newComplaint.category = chooseCategory(catChoice);

    cout << "Enter Complaint Description: ";
    getline(cin, newComplaint.description);

    newComplaint.status = "Pending";

    complaints[count] = newComplaint;
    count++;

    cout << "\nComplaint added successfully! Complaint ID: HE-" << newComplaint.id << "\n";
}

// Display all recorded complaints
void displayComplaints(const Complaint complaints[], int count) {
    if (count == 0) {
        cout << "\nNo complaints have been added yet.\n";
        return;
    }

    cout << "\n==============================================\n";
    cout << "          List of Hostel Complaints\n";
    cout << "==============================================\n";

    for (int i = 0; i < count; i++) {
        cout << "Complaint ID : HE-" << complaints[i].id << "\n";
        cout << "Student Name : " << complaints[i].studentName << "\n";
        cout << "Room Number  : " << complaints[i].roomNumber << "\n";
        cout << "Category     : " << complaints[i].category << "\n";
        cout << "Description  : " << complaints[i].description << "\n";
        cout << "Status       : " << complaints[i].status << "\n";
        cout << "----------------------------------------------\n";
    }
}
