@modul3
Feature: Module 3 IMS Project Yokke

  @postiveTest @accessPageAllocation
  Scenario: TCA-001 User accesses allocation page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-001 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @negativeTest @checkSuggestions
  Scenario: TCA-002 User accesses allocation page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    And User wants to check suggestions "<suggestions>"
    Examples:
      | TCID      | email                       | password       | roles                      | suggestions |
      | TC-ID-002 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader           | edc         |
      | TC-ID-003 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff            | ed          |
      | TC-ID-004 | akun_mti_23@yokke.co.id     | Mti1234!@#$    | Merchant Management Leader | edc         |

  @postiveTest @pagination
  Scenario: TCA-003 User wants to navigate between pages
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    And User navigate between pages
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-005 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @downloadAllocation
  Scenario: TCA-004 User wants to download allocation list
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    And User wants to download allocation list
    Examples:
      | TCID      | email              | password       | roles                          |
      | TC-ID-006 | opetepro@gmail.com | Mti1234567890- | Operational Technology Project |

  @postiveTest @downloadAllocation @filters
  Scenario: TCA-005 User downloads allocation with filters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    And User downloads allocation with filters "<product>"
    Examples:
      | TCID      | email                       | password       | roles            | product                    |
      | TC-ID-007 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | EDC Newland 813 WIFI Mawar |

  @postiveTest @detailAllocation
  Scenario: TCA-006 User wants to view allocation detail page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    And User wants to view allocation detail page "<product>"
    Examples:
      | TCID      | email                       | password       | roles            | product                    |
      | TC-ID-008 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | EDC Newland 813 WIFI Mawar |

  @postiveTest @detailAllocation @allocationHistory
  Scenario: TCA-007 User wants to view modal allocation history
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    And User wants to view allocation history "<product>"
    Examples:
      | TCID      | email                       | password       | roles                      | product                    |
      | TC-ID-009 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader           | EDC Newland 813 WIFI Mawar |
      | TC-ID-010 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff            | EDC Newland 813 WIFI Mawar |
      | TC-ID-011 | akun_mti_23@yokke.co.id     | Mti1234!@#$    | Merchant Management Leader | EDC Newland 813 WIFI Mawar |

  @postiveTest @detailAllocation @downloadAllocationHistory
  Scenario: TCA-008 User wants to download allocation history
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    And User wants to download allocation history "<product>"
    Examples:
      | TCID      | email                       | password       | roles                      | product                    |
      | TC-ID-010 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader           | EDC Newland 813 WIFI Mawar |
      | TC-ID-011 | akun_mti_23@yokke.co.id     | Mti1234!@#$    | Merchant Management Leader | EDC Newland 813 WIFI Mawar |

  @postiveTest @allocationHistory @pagination
  Scenario: TCA-009 User wants to navigate pages in allocation history
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    And User wants to navigate pages in allocation history "<product>"
    Examples:
      | TCID      | email                       | password       | roles            | product                    |
      | TC-ID-012 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | EDC Newland 813 WIFI Mawar |

  @postiveTest @detailAllocation @backListAllocation
  Scenario: TCA-010 User will return to Allocation Page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    And User will return to Allocation Page "<product>"
    Examples:
      | TCID      | email                       | password       | roles            | product                    |
      | TC-ID-013 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | EDC Newland 813 WIFI Mawar |

  @postiveTest @userAddQtyAllocation
  Scenario: TCA-011 User performs product allocation to the merchant
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    And User performs product allocation to the merchant "<product>"
    Examples:
      | TCID      | email                       | password       | roles            | product     |
      | TC-ID-013 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | Yokke Epson |

  @postiveTest @negativeTest @userAddAllocated @verify @OCBC
  Scenario: TCA-012 User inputs quantity during allocation
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    And User inputs quantity during allocation "<product>"
    Examples:
      | TCID      | email                       | password       | roles            | product     |
      | TC-ID-014 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | Yokke Epson |

  @postiveTest @negativeTest @userAddAllocated @verify @others
  Scenario: TCA-013 User inputs quantity during allocation Others
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    And User inputs quantity during allocation others "<product>"
    Examples:
      | TCID      | email                       | password       | roles            | product     |
      | TC-ID-015 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | Yokke Epson |

  @postiveTest @detailAllocation @resetFormAllocation
  Scenario: TCA-014 User resets the allocation form
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    And User resets the allocation form "<product>"
    Examples:
      | TCID      | email                       | password       | roles            | product                    |
      | TC-ID-016 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | EDC Newland 813 WIFI Mawar |
      | TC-ID-017 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff  | EDC Newland 813 WIFI Mawar |

  @postiveTest @detailAllocation @notesOption @moreThan255Character
  Scenario: TCA-015 User adds notes exceeding 255 characters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    And User adds notes exceeding 255 characters "<product>"
    Examples:
      | TCID      | email                       | password       | roles            | product                    |
      | TC-ID-018 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | EDC Newland 813 WIFI Mawar |
      | TC-ID-019 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff  | EDC Newland 813 WIFI Mawar |

  @postiveTest @verify @buttonQtyAddAllocation
  Scenario: TCA-016 User verifies Add Qty button is disabled
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the allocation submenu
    And User verifies Add Qty button is disabled "<product>"
    Examples:
      | TCID      | email                 | password       | roles           | product                    |
      | TC-ID-020 | invent.staff@mail.com | Mti1234567890- | Inventory Staff | EDC Newland 813 WIFI Mawar |

  @postiveTest @accessPageDistributionPlan
  Scenario: TCA-017 User accesses distribution planning
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-021 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @createDistributionPlan
  Scenario: TCA-017 User creates a distribution plan
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User creates a distribution plan
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-022 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |


  @postiveTest @negativeTest @checkSuggestions @vendorSender
  Scenario: TCA-019 - TCA-020 User checks suggested sender vendor
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User checks suggested sender vendor "<sender>"
    Examples:
      | TCID      | email                       | password       | roles            | sender             |
      | TC-ID-023 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | Vendor Maju mundur |
      | TC-ID-024 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff  | Ve                 |


  @postiveTest @negativeTest @checkSuggestions @vendorReceiver
  Scenario: TCA-019 - TCA-020 User verifies suggested receiver vendor
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User verifies suggested receiver vendor "<receiver>"
    Examples:
      | TCID      | email                       | password       | roles            | receiver           |
      | TC-ID-025 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | Vendor Maju mundur |
      | TC-ID-026 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff  | Ve                 |

  @postiveTest @filter @planningPriority
  Scenario: TCA-021 - TCA-022 User wants to filter planning priority
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to filter planning priority "<filters>"
    Examples:
      | TCID      | email                       | password       | roles            | filters |
      | TC-ID-027 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | Urgent  |
      | TC-ID-028 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff  | Regular |

  @postiveTest @filter @approvalStatus
  Scenario: TCA-023 - TCA-025 User wants to filter approval status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to filter approval status "<status>"
    Examples:
      | TCID      | email                       | password       | roles                      | status           |
      | TC-ID-029 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader           | Approved         |
      | TC-ID-030 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff            | Rejected         |
      | TC-ID-031 | akun_mti_23@yokke.co.id     | Mti1234!@#$    | Merchant Management Leader | Waiting Approval |

  @postiveTest @allFilter
  Scenario: TCA-026 User wants to filter and search distribution planning
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to filter distribution planning "<filter>"
    Then User wants to filter by status distribution planning "<status>"
    And User wants to search by vendor "<sender>" and "<receiver>"
    Examples:
      | TCID      | email                       | password       | roles            | filter  | status   | sender             | receiver                            |
      | TC-ID-032 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | Regular | Approved | Vendor Maju mundur | Vendor Maju mundur - WAREHOUSE COBA |

  @postiveTest @detailDistributionPlanning
  Scenario: TCA-027 User wants to view distribution planning details
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to search by vendor "<sender>" and "<receiver>"
    Then User wants to view distribution planning details
    Examples:
      | TCID      | email                       | password       | roles            | sender             | receiver           |
      | TC-ID-033 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | Vendor Maju mundur | Vendor Maju mundur |

  @postiveTest @pagination @distributionPlan
  Scenario: TCA-027 User wants to check pagination
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to check pagination
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-034 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @downloadDistributionPlan @withFilters
  Scenario: TCA-029 User wants to download distribution planning
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to filter planning priority "<filters>"
    Then User wants to download distribution planning
    Examples:
      | TCID      | email                       | password       | roles            | filters |
      | TC-ID-035 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | Urgent  |

  @postiveTest @downloadDistributionPlan @noFilters
  Scenario: TCA-030 User wants to download distribution planning
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to download distribution planning
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-036 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @modalVendorReceiver
  Scenario: TCA-031 User wants to open the recipient vendor modal
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to open the recipient vendor modal
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-037 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @addDistributionPlan
  Scenario: TCA-032 user wants to create a distribution plan
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to create a distribution plan
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-038 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |
      | TC-ID-039 | venadpem_visionet@mail.com  | Mti1234567890- | Inventory Leader |

  @postiveTest @addQty
  Scenario: TCA-033 User wants to add qty product
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to add qty product
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-040 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @negativeTest @addQty
  Scenario: TCA-034 User wants to add more than available stock
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to add more than available stock
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-041 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @negativeTest @addQty @remarks
  Scenario: TCA-034 User wants to add more than available stock
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to add more than available stock
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-042 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @negativeTest @addQty
  Scenario: TCA-035 - TCA-038 User wants to create a distribution plan
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And Create Distribution Plan
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-043 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |
      | TC-ID-044 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff  |

  @negativeTest @addQty @trashRemarks
  Scenario: TCA-037 User wants to delete a distribution plan table
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to delete a distribution plan table
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-045 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @negativeTest @buttonCreate
  Scenario: TCA-039 User wants to check the state of the create button
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to check the state of the create button
    Examples:
      | TCID      | email                       | password       | roles             |
      | TC-ID-046 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader  |
      | TC-ID-047 | venadpem_visionet@mail.com  | Mti1234567890- | Vendor Pemasangan |

  @postiveTest @vendorAddQty
  Scenario: TCA-040 Vendor intends to input planned and actual quantities
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And Vendor intends to input planned and actual quantities
    Examples:
      | TCID      | email                      | password       | roles             |
      | TC-ID-048 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Pemasangan |

  @postiveTest @vendorVerifyArrivalDate
  Scenario: TCA-041 Vendor wants to view the arrival date datepicker
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And Vendor wants to view the arrival date datepicker
    Examples:
      | TCID      | email                      | password       | roles             |
      | TC-ID-049 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Pemasangan |

  @postiveTest @negativeTest @remarks
  Scenario: TCA-042 Vendor wants to add remarks to the plan
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And Vendor to add and delete remarks
    Examples:
      | TCID      | email                      | password       | roles             |
      | TC-ID-050 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Pemasangan |

  @postiveTest @vendor @createDistributionPlan
  Scenario: TCA-043 Vendor wants to create a distribution plan
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And Vendor wants to create a distribution plan
    Examples:
      | TCID      | email                      | password       | roles             |
      | TC-ID-051 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Pemasangan |

  @postiveTest @negativeTest @addQty @trashRemarks
  Scenario: TCA-044 Vendor to delete remarks
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And Vendor to add and delete remarks
    Examples:
      | TCID      | email                      | password       | roles             |
      | TC-ID-052 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Pemasangan |

  @postiveTest @approved
  Scenario: TCA-045 User wants to approve the distribution plan
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to approve the distribution plan
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-053 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @approved
  Scenario: TCA-046 User wants to reject the distribution plan
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to reject the distribution plan
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-054 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @detailDistributionPlanning @DOReference
  Scenario: TCA-047 User wants to view the distribution planning detail page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to view the distribution planning detail page
    Examples:
      | TCID      | email                       | password       | roles                      |
      | TC-ID-055 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader           |
      | TC-ID-056 | akun_mti_23@yokke.co.id     | Mti1234!@#$    | Merchant Management Leader |
      | TC-ID-057 | venadpem_visionet@mail.com  | Mti1234567890- | Vendor Pemasangan          |
      | TC-ID-058 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff            |

  @postiveTest @detailDistributionPlanning @downloadDetailDistributionPlan
  Scenario: TCA-048 User wants to download the distribution planning page and go back
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to download the distribution planning page and go back
    Examples:
      | TCID      | email                       | password       | roles                      |
      | TC-ID-059 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader           |
      | TC-ID-060 | akun_mti_23@yokke.co.id     | Mti1234!@#$    | Merchant Management Leader |
      | TC-ID-061 | venadpem_visionet@mail.com  | Mti1234567890- | Vendor Pemasangan          |
      | TC-ID-062 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff            |

  @postiveTest @downloadListDistributionPlan
  Scenario: User wants to download the distribution planning on list page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And User wants to download the distribution planning on list page
    Examples:
      | TCID      | email                           | password       | roles                      |
      | TC-ID-063 | inventoryleader@getnada.com     | Mti1234567890- | Inventory Leader           |
      | TC-ID-064 | akun_mti_23@yokke.co.id         | Mti1234!@#$    | Merchant Management Leader |
      | TC-ID-065 | venadpem_visionet@mail.com      | Mti1234567890- | Vendor Pemasangan          |
      | TC-ID-066 | spadminmelativisionet@gmail.com | Mti1234567890- | User SP Admin              |
      | TC-ID-067 | invent.staff@mail.com           | Mti1234567890- | Inventory Staff            |

  @postiveTest @accessDistributionDeliveryOrder
  Scenario: TCA-049 User wants to open the distribution delivery order page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to open the distribution delivery order page
    Examples:
      | TCID      | email                       | password       | roles             |
      | TC-ID-068 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader  |
      | TC-ID-069 | venadpem_visionet@mail.com  | Mti1234567890- | Vendor Pemasangan |
      | TC-ID-070 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff   |

  @negativeTest @accessDistributionDeliveryOrder @unauthorizedRoles
  Scenario: TCA-050 The "Create New" button is not displayed for unauthorized roles
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And The create new button is not displayed for unauthorized roles
    Examples:
      | TCID      | email                           | password       | roles                          |
      | TC-ID-071 | spadminmelativisionet@gmail.com | Mti1234567890- | User SP Admin                  |
      | TC-ID-072 | opetepro@gmail.com              | Mti1234567890- | Operational Technology Project |
      | TC-ID-073 | mermansta@gmail.com             | Mti1234567890- | Merchant Management Staff      |

  @postiveTest @create @formDDO
  Scenario: TCA-051 Clicking "Create New" opens the new DO page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And Clicking create new opens the new DO page
    Examples:
      | TCID      | email                       | password       | roles             |
      | TC-ID-068 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader  |
      | TC-ID-069 | venadpem_visionet@mail.com  | Mti1234567890- | Vendor Pemasangan |
      | TC-ID-070 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff   |

  @postiveTest @filterCategory @dropdownOptions
  Scenario: TCA-052 User wants to verify that a dropdown option exists in the category filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And Verify that a dropdown option exists in the category filter
    Examples:
      | TCID      | email                           | password       | roles                          |
      | TC-ID-071 | inventoryleader@getnada.com     | Mti1234567890- | Inventory Leader               |
      | TC-ID-072 | venadpem_visionet@mail.com      | Mti1234567890- | Vendor Pemasangan              |
      | TC-ID-073 | invent.staff@mail.com           | Mti1234567890- | Inventory Staff                |
      | TC-ID-074 | spadminmelativisionet@gmail.com | Mti1234567890- | User SP Admin                  |
      | TC-ID-075 | opetepro@gmail.com              | Mti1234567890- | Operational Technology Project |
      | TC-ID-076 | mermansta@gmail.com             | Mti1234567890- | Merchant Management Staff      |

  @postiveTest @filter @category @all
  Scenario: TCA-053 User wants to filter by category
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to filter by category all
    Examples:
      | TCID      | email                       | password       | roles                          |
      | TC-ID-077 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader               |
      | TC-ID-078 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff                |
      | TC-ID-079 | opetepro@gmail.com          | Mti1234567890- | Operational Technology Project |
      | TC-ID-080 | mermansta@gmail.com         | Mti1234567890- | Merchant Management Staff      |

  @postiveTest @filter @category @incoming
  Scenario: TCA-054 User wants to filter by category
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to filter by category incoming
    Examples:
      | TCID      | email                       | password       | roles                          |
      | TC-ID-081 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader               |
      | TC-ID-082 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff                |
      | TC-ID-083 | opetepro@gmail.com          | Mti1234567890- | Operational Technology Project |
      | TC-ID-084 | mermansta@gmail.com         | Mti1234567890- | Merchant Management Staff      |

  @postiveTest @filter @category @outgoing
  Scenario: TCA-055 User wants to filter by category
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to filter by category outgoing
    Examples:
      | TCID      | email                       | password       | roles                          |
      | TC-ID-085 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader               |
      | TC-ID-086 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff                |
      | TC-ID-087 | opetepro@gmail.com          | Mti1234567890- | Operational Technology Project |
      | TC-ID-088 | mermansta@gmail.com         | Mti1234567890- | Merchant Management Staff      |

  @negativeTest @noFilter @approvalStatus @SPAdmin
  Scenario: TCA-056 Approval status filter is not displayed for the SP Admin role
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And Approval status filter is not displayed for the SP Admin role
    Examples:
      | TCID      | email                           | password       | roles         |
      | TC-ID-089 | spadminmelativisionet@gmail.com | Mti1234567890- | User SP Admin |

  @postiveTest @dropdownOptions @approvalStatus
  Scenario: TCA-057 Approval status filter is not displayed for the SP Admin role
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And Verify the dropdown values displayed in approval status
    Examples:
      | TCID      | email                 | password       | roles                          |
      | TC-ID-090 | invent.staff@mail.com | Mti1234567890- | Inventory Staff                |
      | TC-ID-091 | opetepro@gmail.com    | Mti1234567890- | Operational Technology Project |
      | TC-ID-092 | mermansta@gmail.com   | Mti1234567890- | Merchant Management Staff      |

  @postiveTest @filter @approvalStatus @all
  Scenario: TCA-058 User wants to filter by approval status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to filter by approval status all
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-093 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @filter @approvalStatus @approved
  Scenario: TCA-059 User wants to filter by approval status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to filter by approval status approved
    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-094 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @filter @approvalStatus @Rejected
  Scenario: TCA-060 User wants to filter by approval status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to filter by approval status rejected
    Examples:
      | TCID      | email              | password       | roles                          |
      | TC-ID-095 | opetepro@gmail.com | Mti1234567890- | Operational Technology Project |

  @postiveTest @filter @approvalStatus @waitingApproval
  Scenario: TCA-061 User wants to filter by approval status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to filter by approval status waiting approval
    Examples:
      | TCID      | email               | password       | roles                     |
      | TC-ID-096 | mermansta@gmail.com | Mti1234567890- | Merchant Management Staff |

  @postiveTest @verify @DOStatus
  Scenario: TCA-062 Verify the dropdown values displayed in DO Status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And Verify the dropdown values displayed in DO Status
    Examples:
      | TCID      | email               | password       | roles                     |
      | TC-ID-097 | mermansta@gmail.com | Mti1234567890- | Merchant Management Staff |

  @postiveTest @verify @DOStatus @all
  Scenario: TCA-063 User wants to filter by DO Status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to filter by DO Status all
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-098 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @verify @DOStatus @DOcreated
  Scenario: TCA-064 User wants to filter by DO Status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to filter by DO Status DO Created
    Examples:
      | TCID      | email               | password       | roles                     |
      | TC-ID-099 | mermansta@gmail.com | Mti1234567890- | Merchant Management Staff |

  @postiveTest @verify @DOStatus @readytoPickUp
  Scenario: TCA-065 User wants to filter by DO Status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to filter by DO Status ready to pick up
    Examples:
      | TCID      | email               | password       | roles                     |
      | TC-ID-100 | mermansta@gmail.com | Mti1234567890- | Merchant Management Staff |

  @postiveTest @verify @DOStatus @onDelivery
  Scenario: TCA-066 User wants to filter by DO Status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to filter by DO Status on delivery
    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-101 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @verify @DOStatus @received
  Scenario: TCA-067 User wants to filter by DO Status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to filter by DO Status received
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-102 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @verify @DOStatus @validated
  Scenario: TCA-068 User wants to filter by DO Status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to filter by DO Status validated
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-103 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @negativeTest @checkSuggestions @DONumbers
  Scenario: TCA-069 DO Number search suggests after 3 characters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And DO Number search suggests after 3 characters "<suggestions>"
    Examples:
      | TCID      | email                       | password       | roles            | suggestions |
      | TC-ID-104 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | 000         |
      | TC-ID-105 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff  | 00          |

  @postiveTest @filter @datepicker
  Scenario: TCA-070 User wants to filter based on a date range
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to filter based on a date range
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-106 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @negativeTest @checkSuggestions @shippingVendor
  Scenario: TCA-071 User wants to check the suggested shipping vendor
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to check the suggested shipping vendor "<suggestions>"
    Examples:
      | TCID      | email                       | password       | roles            | suggestions |
      | TC-ID-107 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | MTI         |
      | TC-ID-108 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff  | MT          |

  @postiveTest @negativeTest @checkSuggestions @receivedVendor
  Scenario: TCA-072 User wants to check the suggested receiving vendor
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to check the suggested receiving vendor "<suggestions>"
    Examples:
      | TCID      | email                       | password       | roles            | suggestions |
      | TC-ID-109 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | TEST        |
      | TC-ID-110 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff  | TE          |

  @negativeTest @verify @dataNotFound
  Scenario: TCA-073 User wants to check the suggested receiving vendor
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User searched for data that could not be found "<dummy>"
    Examples:
      | TCID      | email                       | password       | roles            | dummy |
      | TC-ID-111 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | abc   |

  @postiveTest @allFilter @DDO
  Scenario: TCA-074 User wants to apply all filters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to apply all filters
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-112 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @verify @categoryDDO @outgoing
  Scenario: TCA-075 User wants to check the DDO category outgoing
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to check the DDO category outgoing "<data>" "<roles>"
    Examples:
      | TCID      | email                       | password       | roles             | data       |
      | TC-ID-113 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader  | MTI        |
      | TC-ID-114 | akun_mti_51@yokke.co.id     | Mti1234567890- | Vendor Pemasangan | MTI        |
      | TC-ID-115 | akun_mti_78@yokke.co.id     | Mti1234567890- | SP Admin          | TEST SIT 2 |

  @postiveTest @verify @categoryDDO @incoming
  Scenario: TCA-076 User wants to check the DDO category incoming
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to check the DDO category incoming "<roles>" "<shipper>" "<receiver>"
    Examples:
      | TCID      | email                       | password       | roles             | shipper    | receiver   |
      | TC-ID-116 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader  | TEST SIT 2 | MTI        |
      | TC-ID-117 | akun_mti_51@yokke.co.id     | Mti1234567890- | Vendor Pemasangan | TEST SIT 2 | MTI        |
      | TC-ID-118 | akun_mti_78@yokke.co.id     | Mti1234567890- | SP Admin          | TEST SIT 2 | TEST SIT 2 |


  @postiveTest @verify @categoryDDO @outgoing @vendor
  Scenario: TCA-077 User wants to check the DDO category outgoing vendor
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to check the DDO category outgoing vendor "<shipper>" "<receiver>"
    Examples:
      | TCID      | email                       | password       | roles             | shipper    | receiver   |
      | TC-ID-119 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader  | Vendor GST | TEST SIT 2 |
      | TC-ID-120 | tobiastestuat@gmail.com     | Mtimantab123@  | Vendor Pemasangan | Vendor GST | TEST SIT 2 |
      | TC-ID-121 | akun_mti_78@yokke.co.id     | Mti1234567890- | SP Admin          | TEST SIT 2 | TEST SIT 2 |

  @postiveTest @verify @allVendor
  Scenario: TCA-078 User are able to see all vendors and SP admins listed in the DO
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User are able to see all vendors and SP admins listed in the DO
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-122 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @negativeTest @verify @allVendor
  Scenario: TCA-079 Vendor Admin cannot see DOs that are not related to their Vendor
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And Vendor Admin cannot see DOs that are not related to their Vendor
    Examples:
      | TCID      | email                   | password       | roles             |
      | TC-ID-123 | tobiastestuat@gmail.com | Mtimantab123@  | Vendor Pemasangan |
      | TC-ID-124 | akun_mti_78@yokke.co.id | Mti1234567890- | SP Admin          |

  @postiveTest @detail @waitingApproval
  Scenario: TCA-080 User want to see the detailed information of the DDO
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User want to see the detailed information of the DDO status waiting approval
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-125 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @detail @rejected
  Scenario: TCA-081 User want to see the detailed information of the DDO
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User want to see the detailed information of the DDO status rejected
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-126 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @detail @approved
  Scenario: TCA-082 User want to see the detailed information of the DDO
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User want to see the detailed information of the DDO status approved
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-127 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @detail @ddo @merchant @opstech @vendor
  Scenario: TCA-083 User want to see the detailed information
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User want to see the detailed information
    Examples:
      | TCID      | email                       | password       | roles                          |
      | TC-ID-128 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader               |
      | TC-ID-129 | tobiastestuat@gmail.com     | Mtimantab123@  | Vendor Pemasangan              |
      | TC-ID-130 | akun_mti_78@yokke.co.id     | Mti1234567890- | SP Admin                       |
      | TC-ID-131 | opetepro@gmail.com          | Mti1234567890- | Operational Technology Project |
      | TC-ID-132 | akun_mti_23@yokke.co.id     | Mti1234!@#$    | Merchant Management Leader     |
      | TC-ID-133 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff                |

  @postiveTest @verifyDocument @DDO @approved
  Scenario: TCA-084 User wants to download approved Distribution Delivery Orders
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to download approved Distribution Delivery Orders
    Examples:
      | TCID      | email                       | password       | roles             |
      | TC-ID-134 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader  |
      | TC-ID-135 | tobiastestuat@gmail.com     | Mtimantab123@  | Vendor Pemasangan |

  @postiveTest @verifyDocument @DDO @downloadDistributionPlan
  Scenario: TCA-085 User wants to download approved Distribution Delivery Orders
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to download anda verify document distribution delivery orders
    Examples:
      | TCID      | email                       | password       | roles             |
      | TC-ID-136 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader  |
      | TC-ID-137 | tobiastestuat@gmail.com     | Mtimantab123@  | Vendor Pemasangan |

  @postiveTest @pagination @DDO
  Scenario: TCA-086 User wants to move another page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to move another page
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-138 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @checkSortByRole @DDO @inventoryleader
  Scenario: TCA-087 Inventory leader wants to check approval status order
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And Inventory leader wants to check approval status order "<status1>" "<status2>" "<status3>"
    Examples:
      | TCID      | email                       | password       | roles            | status1          | status2  | status3  |
      | TC-ID-139 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | Waiting Approval | Approved | Rejected |

  @positiveTest @checkSortByRole @DDO @inventoryStaff
  Scenario: TCA-088 Inventory staff wants to check approval status order
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And Inventory staff wants to check approval status order "<status1>" "<status2>" "<status3>"
    Examples:
      | TCID      | email                 | password       | roles           | status1  | status2  | status3          |
      | TC-ID-140 | invent.staff@mail.com | Mti1234567890- | Inventory Staff | Rejected | Approved | Waiting Approval |

  @positiveTest @checkSortByRole @DDO @nonInventory
  Scenario: TCA-089 User non inventory wants to check approval status order
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User non inventory wants to check category "<status1>" "<status2>"
    Examples:
      | TCID      | email                   | password       | roles                          | status1  | status2  |
      | TC-ID-141 | akun_mti_23@yokke.co.id | Mti1234!@#$    | Merchant Management Leader     | Outgoing | incoming |
      | TC-ID-142 | opetepro@gmail.com      | Mti1234567890- | Operational Technology Project | Outgoing | incoming |

  @positiveTest @checkSortByRole @DDO @vendor
  Scenario: TCA-090 - TCA-091 Vendor wants to check approval status order
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And Vendor wants to check approval status order
    Examples:
      | TCID      | email                   | password       | roles                          |
      | TC-ID-143 | akun_mti_23@yokke.co.id | Mti1234!@#$    | Merchant Management Leader     |
      | TC-ID-144 | opetepro@gmail.com      | Mti1234567890- | Operational Technology Project |
      | TC-ID-145 | akun_mti_78@yokke.co.id | Mti1234567890- | SP Admin                       |

  @positiveTest @negativeTest @formCreate @DDO
  Scenario: TCA-092 User fills out Distribution Delivery Order form
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User inventory leader fills out Distribution Delivery Order form
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-146 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @negativeTest @formCreate @DDO
  Scenario: TCA-093 User fills out Distribution Delivery Order form
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User vendor fills out Distribution Delivery Order form
    Examples:
      | TCID      | email                      | password       | roles             |
      | TC-ID-147 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Pemasangan |

  @positiveTest @addressVendor
  Scenario: TCA-094 User wants to check the vendor address automatically
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to check the vendor address automatically
    Examples:
      | TCID      | email                       | password       | roles             |
      | TC-ID-148 | inventoryleader@getnada.com | Mti1234567890- | Vendor Pemasangan |

  @positiveTest @verifyDDONumber
  Scenario: TCA-095 User wants to verify the DDO number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to verify the DDO number
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-149 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @verifyBANumber
  Scenario: TCA-096 User wants to verify the BA number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to verify the BA number
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-150 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @negativeTest @notesDDO
  Scenario: TCA-097 User wants to verify handling notes ddo max lenght
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to verify handling notes ddo max lenght
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-151 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @negativeTest @verify @validationSummary @listSN
  Scenario: TCA-098 User wants to check the Validation Summary and SN List button
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to check the Validation Summary and SN List button
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-152 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @negativeTest @verify @listSN @popUp
  Scenario: TCA-099 User want to check the SN List modal
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User want to check the SN List modal
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-153 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @planningReference
  Scenario: TCA-100 User navigates to Distribution Planning via Planning Reference
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User navigates to Distribution Planning via Planning Reference
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-154 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @DOReference
  Scenario: TCA-101 User navigates to Distribution Delivery Order via DO Reference
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User navigates to Distribution Delivery Order via DO Reference
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-155 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @DOReference
  Scenario: TCA-102 User validates product-related dropdowns and adds a product row
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User validates product-related dropdowns and adds a product row
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-156 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @validationQty @DDO
  Scenario: TCA-103 - TCA-105 Product Qty auto-fills when from Distribution Planning touchpoint
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution planning submenu
    And Product Qty auto-fills when from Distribution Planning touchpoint
    Examples:
      | TCID      | email                      | password       | roles             |
      | TC-ID-157 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Pemasangan |

  @negativeTest @sentQty @disable
  Scenario: TCA-106 Sent Qty autofills if touchpoint isn't Distribution Planning
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And Sent Qty autofills if touchpoint is not Distribution Planning
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-158 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @qtyProduct @deliveryProduct @disable
  Scenario: TCA-107 - TCA-108 Sent Qty and Delivery Qty are disabled if the type is EDC
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And Sent Qty and Delivery Qty are disabled if the type is EDC
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-159 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @qtyProduct @deliveryProduct @disable
  Scenario: TCA-109 Tag field auto-fills after selecting Product Name
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And Tag field auto-fills after selecting Product Name
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-160 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @verify @conditionTypeProduct
  Scenario: TCA-110 Validation of Member Bank & EDC Color options based on SAM Product Type
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And Validation of Member Bank & EDC Color options based on SAM Product Type "<typeProduct>"
    Examples:
      | TCID      | email                       | password       | roles            | typeProduct |
      | TC-ID-161 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | SAM Card    |
      | TC-ID-162 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | Dongle      |

  @postiveTest @dropdown @memberBank
  Scenario: TCA-111 Validation of Member Bank option if value
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And Validation of Member Bank option if value
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-163 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @logAcitivy @empty
  Scenario: TCA-112 User wants to check DDO creation log but its empty
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to check DDO creation log but its empty
    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-164 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @logAcitivy @reCreate
  Scenario: TCA-113 User checks recreate activity log
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User checks recreate activity log
    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-165 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @logAcitivy @listDDO
  Scenario: TCA-114 User clicks cancel button, then navigates to list page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User clicks cancel button, then navigates to list page
    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-166 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @logAcitivy @handleMisMatchData
  Scenario: TCA-115 User cant proceed creating DDO due to mismatch
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User cant proceed creating DDO due to mismatch
    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-167 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @positiveTest @modal @createDDO
  Scenario: TCA-116 - TCA-017 User checks popup after clicking next in create DDO
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User checks popup after clicking next in create DDO
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-168 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @stopScanSN
  Scenario: TCA-018 User wants to click stop scan DDO
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to click stop scan DDO
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-169 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @logAcitivy @createDDO
  Scenario: TCA-119 User wants to check create DO activity log
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to check create DO activity log
    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-170 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @negativeTest @detailDDO @everyfieldDisabled
  Scenario: TCA-120 User wants to check that all buttons and fields are disabled
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to check that all buttons and fields are disabled
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-171 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @detailDDO @cancelPage
  Scenario: TCA-121 User wants to cancel from the DDO detail page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to cancel from the DDO detail page
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-172 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @detailDDO @reject @reasonMaxLenght
  Scenario: TCA-122 User wants to check rejection reason and reject
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to check rejection reason and reject
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-173 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @detailDDO @cancelPage @approvedPopup
  Scenario: TCA-123 User wants to cancel the popup on approved status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to cancel the popup on approved status
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-174 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @verify @statusReadytoPickUp
  Scenario: TCA-124 User checks Ready to Pick Up status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User checks Ready to Pick Up status
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-175 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @verify @statusDelivery
  Scenario: TCA-125 User checks delivery status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User checks delivery status
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-176 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @verify @validationSummary @validated
  Scenario: TCA-126 - TCA-127 User opens validation summary
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User check modal validation summary
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-177 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @verify @validationSummary @notValidated
  Scenario: TCA-128 User cant opens validation summary with status on delivery
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User cant opens validation summary with status on delivery
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-178 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @verify @validationSummary @accordion
  Scenario: TCA-129 User opens validation summary and open accordion
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User opens validation summary and open accordion
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-179 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @listSN @active
  Scenario: TCA-130 User check button list serial number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User check button list serial number
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-180 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @listSN @openModal
  Scenario: TCA-131 - TCA-132 User open modal list serial number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User open modal list serial number
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-181 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @listSN @openModal @byStatus
  Scenario: TCA-133 - TCA-137 User open modal list serial number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User open modal list serial number "<doStatus>"
    Examples:
      | TCID      | email                       | password       | roles            | doStatus         |
      | TC-ID-182 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | On Delivery      |
      | TC-ID-183 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff  | DO Created       |
      | TC-ID-184 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | Ready to Pick Up |
      | TC-ID-185 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff  | Received         |
      | TC-ID-186 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff  | Validated        |

  @postiveTest @BAReference
  Scenario: TCA-138 User wants to open the BA Reference
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to open the BA Reference
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-187 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @BAReference @validData
  Scenario: TCA-139 - TCA-040 User wants to open the BA Reference with data
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to open the BA Reference with data "<doNumber>"
    Examples:
      | TCID      | email                       | password       | roles            | doStatus    | doNumber                  |
      | TC-ID-188 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | On Delivery | DO/MTI/VND/20250723/00005 |

  @postiveTest @planningReference
  Scenario: TCA-141 User wants to open the planning reference
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to open the planning reference
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-189 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @planningReference @validData
  Scenario: TCA-142 - TCA-143 User wants to open the planning reference with data
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to open the planning reference with data "<doNumber>"
    Examples:
      | TCID      | email                       | password       | roles            | doNumber                  |
      | TC-ID-190 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | DO/VND/VND/20250812/00002 |

  @postiveTest @negativeTest @validateQty
  Scenario: TCA-144 - TCA-146 User wants to check the enabled field on the recipient vendor
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to check the enabled field on the recipient vendor "<doNumber>"
    Examples:
      | TCID      | email                      | password       | roles             | doNumber                  |
      | TC-ID-191 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Pemasangan | DO/MTI/VND/20250812/00003 |

  @postiveTest @checkValidateQty @Back
  Scenario: TCA-147 - TCA-148 User checks field validation and navigates back
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User checks field validation and navigates back "<doNumber>"
    Examples:
      | TCID      | email                      | password       | roles             | doNumber                  |
      | TC-ID-192 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Pemasangan | DO/MTI/VND/20250812/00003 |

  @postiveTest @checkModal @pickUp
  Scenario: TCA-149 User proceeds DDO to pick up
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User proceeds DDO to pick up "<doNumber>"
    Examples:
      | TCID      | email                      | password       | roles             | doNumber                  |
      | TC-ID-193 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Pemasangan | DO/VND/VND/20250724/00013 |

  @negativeTest @verifyModal @pickUp
  Scenario: TCA-150 User checks pickup verification popup
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User checks pickup verification popup "<doNumber>"
    Examples:
      | TCID      | email                      | password       | roles             | doNumber                  |
      | TC-ID-194 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Pemasangan | DO/VND/VND/20250724/00013 |

  @positiveTest @verifyData @pickUptoOnDelivery @detail
  Scenario: TCA-151 User verifies successful pickup creation, status is On Delivery, and log entry is present
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User verifies successful pickup creation, status is On Delivery, and log entry is present
    Examples:
      | TCID      | email                      | password       | roles             |
      | TC-ID-195 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Pemasangan |

  @positiveTest @assetBank @verify
  Scenario: TCA-152 User verifies successful pickup creation, status is On Delivery, and asset is stored in the asset bank
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the bank asset submenu
    And User verifies successful pickup creation, status is On Delivery, and asset is stored in the asset bank
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-196 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @negativeTest @buttonReceive @hidden
  Scenario: TCA-153 Receive button is hidden when status is not On Delivery
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And Receive button is hidden when status is not On Delivery
    Examples:
      | TCID      | email                      | password       | roles             |
      | TC-ID-197 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Pemasangan |

  @positiveTest @vendorReceive
  Scenario: TCA-154 User wants to perform receive action for the DDO
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to perform receive action for the DDO
    Examples:
      | TCID      | email                      | password       | roles             |
      | TC-ID-198 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Pemasangan |

  @positiveTest @negativeTest @vendorReceive
  Scenario: TCA-155 User wants to check the Validate button
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to check the Validate button
    Examples:
      | TCID      | email                      | password       | roles             |
      | TC-ID-199 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Pemasangan |

  @positiveTest @negativeTest @recreate
  Scenario: TCA-156 User wants to recreate the rejected DDO
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User wants to recreate "<doNumber>" the rejected DDO "<roles>"
    Examples:
      | TCID      | email                       | password       | roles            | doNumber                  |
      | TC-ID-200 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader | DO/MTI/VND/20250724/00005 |
      | TC-ID-201 | venadpem_visionet@mail.com  | Mti1234567890- | Vendor Penerima  | DO/MTI/VND/20250724/00005 |
      | TC-ID-202 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff  | DO/VND/VND/20250807/00001 |
      | TC-ID-203 | akun_mti_51@yokke.co.id     | Mti1234567890- | Vendor Pengirim  | DO/VND/VND/20250731/00001 |

  @positiveTest @negativeTest @recreate
  Scenario: TCA-157 User submits and sees the Validation Summary popup
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User submits and sees the Validation Summary popup "<doNumber>"
    Examples:
      | TCID      | email                   | password       | roles           | doNumber                  |
      | TC-ID-204 | akun_mti_51@yokke.co.id | Mti1234567890- | Vendor Penerima | DO/VND/VND/20250806/00002 |

  @positiveTest @logAcitivy @validated
  Scenario: TCA-158 User validates the activity log entry Validated
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User validates the activity log entry Validated
    Examples:
      | TCID      | email                   | password       | roles           |
      | TC-ID-205 | akun_mti_51@yokke.co.id | Mti1234567890- | Vendor Penerima |

  @negativeTest @verifySave @beforeScanSNValidate
  Scenario: TCA-159 User verifies Save button is disabled before SN is scanned
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User verifies Save button is disabled before SN is scanned
    Examples:
      | TCID      | email                   | password       | roles           |
      | TC-ID-206 | akun_mti_51@yokke.co.id | Mti1234567890- | Vendor Penerima |

  @negativeTest @verifyCancel @validateDDO
  Scenario: TCA-160 User clicks Cancel while validating the DDO
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution delivery order submenu
    And User clicks Cancel while validating the DDO
    Examples:
      | TCID      | email                   | password       | roles           |
      | TC-ID-207 | akun_mti_51@yokke.co.id | Mti1234567890- | Vendor Penerima |

  @positiveTest @pageDR @verify
  Scenario: TCA-161 User opens the Distribution Return page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User opens the Distribution Return page
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-208 | akun_mti_51@yokke.co.id     | Mti1234567890- | Vendor Penerima  |
      | TC-ID-209 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |
      | TC-ID-210 | venadpem_visionet@mail.com  | Mti1234567890- | Vendor Penerima  |
      | TC-ID-211 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff  |

  @positiveTest @negativeTest @userMTI @vendor @spAdmin
  Scenario: TCA-162 - TCA-164 Data shown matches the MTI user
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And Data shown matches the MTI user "<roles>"
    Examples:
      | TCID      | email                           | password       | roles            |
      | TC-ID-212 | inventoryleader@getnada.com     | Mti1234567890- | Inventory Leader |
      | TC-ID-213 | invent.staff@mail.com           | Mti1234567890- | Inventory Staff  |
      | TC-ID-214 | venadpem_visionet@mail.com      | Mti1234567890- | Vendor Penerima  |
      | TC-ID-215 | spadminmelativisionet@gmail.com | Mti1234567890- | SP Admin         |

  @positiveTest @approvalStatus
  Scenario: TCA-165 Verify dropdown options in the Approval Status filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And Verify dropdown options in the Approval Status filter
    Examples:
      | TCID      | email                           | password       | roles           |
      | TC-ID-216 | invent.staff@mail.com           | Mti1234567890- | Inventory Staff |
      | TC-ID-217 | spadminmelativisionet@gmail.com | Mti1234567890- | SP Admin        |

  @positiveTest @approvalStatus @filter
  Scenario: TCA-166 - TCA-168 User filters DR by Approved, Rejected, and Waiting Approval statuses
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User filters DR by Approved, Rejected, and Waiting Approval statuses
    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-218 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @positiveTest @dropdownOption @DRStatus
  Scenario: TCA-169 Verify dropdown options in the DR Status filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And Verify dropdown options in the DR Status filter
    Examples:
      | TCID      | email                           | password       | roles           |
      | TC-ID-219 | invent.staff@mail.com           | Mti1234567890- | Inventory Staff |
      | TC-ID-220 | spadminmelativisionet@gmail.com | Mti1234567890- | SP Admin        |

  @positiveTest @negativeTest @filterbyDRStatus
  Scenario: TCA-170 - TCA-175 User wants to filter based on the DR Status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User wants to filter based on the DR Status
    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-221 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @positiveTest @negativeTest @filterbyDRStatus
  Scenario: TCA-176 User wants to check the suggested DR number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User wants to check the suggested DR number "<suggestions>"
    Examples:
      | TCID      | email                       | password       | roles           | suggestions |
      | TC-ID-222 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff | DO/         |
      | TC-ID-223 | inventoryleader@getnada.com | Mti1234567890- | Inventory Staff | DO          |

  @positiveTest @negativeTest @filterSendingVendor
  Scenario: TCA-177 User wants to check the suggested sending vendor
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User wants to check the suggested sending vendor "<suggestions>"
    Examples:
      | TCID      | email                       | password       | roles           | suggestions |
      | TC-ID-224 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff | Vis         |
      | TC-ID-225 | inventoryleader@getnada.com | Mti1234567890- | Inventory Staff | Vi          |

  @positiveTest @negativeTest @filterReceiveVendor
  Scenario: TCA-178 User wants to check the suggested receiving vendor
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User wants to verify the suggested receiving vendor "<suggestions>"
    Examples:
      | TCID      | email                       | password       | roles           | suggestions |
      | TC-ID-226 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff | Vis         |
      | TC-ID-227 | inventoryleader@getnada.com | Mti1234567890- | Inventory Staff | Vi          |

  @negativeTest @filterWithoutClicking
  Scenario: TCA-179 Select a filter without clicking the Search button
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And Select a filter without clicking the Search button "suggestions"
    Examples:
      | TCID      | email                 | password       | roles           | suggestions |
      | TC-ID-228 | invent.staff@mail.com | Mti1234567890- | Inventory Staff | Vis         |

  @positiveTest @displayStatus @byRoles
  Scenario: TCA-180 Status display is based on the logged in user role
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And Status display is based on the logged in user role "<roles>"
    Examples:
      | TCID      | email                           | password       | roles            |
      | TC-ID-230 | inventoryleader@getnada.com     | Mti1234567890- | Inventory Leader |
      | TC-ID-229 | invent.staff@mail.com           | Mti1234567890- | Inventory Staff  |
      | TC-ID-231 | venadpem_visionet@mail.com      | Mti1234567890- | Vendor Penerima  |
      | TC-ID-232 | spadminmelativisionet@gmail.com | Mti1234567890- | SP Admin         |

  @positiveTest @detailByRoles @DR
  Scenario: TCA-181 User intends to view DR details based on their role
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User intends to view DR details based on their role "<roles>"
    Examples:
      | TCID      | email                           | password       | roles            |
      | TC-ID-233 | inventoryleader@getnada.com     | Mti1234567890- | Inventory Leader |
      | TC-ID-234 | invent.staff@mail.com           | Mti1234567890- | Inventory Staff  |
      | TC-ID-235 | venadpem_visionet@mail.com      | Mti1234567890- | Vendor Penerima  |
      | TC-ID-236 | spadminmelativisionet@gmail.com | Mti1234567890- | SP Admin         |

  @positiveTest @downloadListDR
  Scenario: TCA-182 User wants to download the DR list
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User wants to download the DR list
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-237 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @nextPreviousPage @DR
  Scenario: TCA-183 User clicks next and previous on the DR list page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User clicks next and previous on the DR list page
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-238 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @negativeTest @detailByRoles @DR
  Scenario: TCA-184 - TCA-185 User wants to access the page to create a DR
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User wants to access the page to create a DR "<roles>"
    Examples:
      | TCID      | email                      | password       | roles           |
      | TC-ID-241 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Penerima |
      | TC-ID-242 | invent.staff@mail.com      | Mti1234567890- | Inventory Staff |

  @positiveTest @negativeTest @detailByRoles @DR
  Scenario: TCA-186 - TCA-191, TCA-193 The vendor field on the DR creation page is autofilled
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And The vendor field on the DR creation page is autofilled
    Examples:
      | TCID      | email                      | password       | roles           |
      | TC-ID-243 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Penerima |

  @negativeTest @detailByRoles @DR
  Scenario: TCA-192 User checks the validation summary in the detail view and SN list
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User checks the validation summary in the detail view and SN list
    Examples:
      | TCID      | email                      | password       | roles           |
      | TC-ID-244 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Penerima |

  @positiveTest @detailSN @photoUploaded
  Scenario: TCA-194 User wants to check the SN list in the DR detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User wants to check the SN list in the DR detail
    Examples:
      | TCID      | email                      | password       | roles           |
      | TC-ID-245 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Penerima |

  @positiveTest @BAReference
  Scenario: TCA-195 User directly accesses the BA Reference page and finds no results
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User directly accesses the BA Reference page and finds no results
    Examples:
      | TCID      | email                      | password       | roles           |
      | TC-ID-246 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Penerima |

  @positiveTest @DRReference
  Scenario: TCA-196 User wants to access the DR Reference
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User wants to access the DR Reference
    Examples:
      | TCID      | email                      | password       | roles           |
      | TC-ID-247 | venadpem_visionet@mail.com | Mti1234567890- | Vendor Penerima |

  @positiveTest @negativeTest @planningReference
  Scenario: TCA-197 User wants to access the planning reference
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User wants to access the planning reference "<roles>"
    Examples:
      | TCID      | email                   | password       | roles           |
      | TC-ID-248 | akun_mti_51@yokke.co.id | Mti1234567890- | Vendor          |
      | TC-ID-249 | invent.staff@mail.com   | Mti1234567890- | Inventory Staff |

  @positiveTest @negativeTest @create @verify
  Scenario: TCA-198 - TCA-201 User wants to create a distribution return
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User wants to create a distribution return
    Examples:
      | TCID      | email                       | password       | roles  |
      | TC-ID-250 | vendor_visionet_wh@mail.com | Mti1234567890- | Vendor |

  @positiveTest @verify @logActivity @DRNumber
  Scenario: TCA-202 User wants to check the DR number and log the activity
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User wants to check the DR number and log the activity
    Examples:
      | TCID      | email                       | password       | roles  |
      | TC-ID-251 | vendor_visionet_wh@mail.com | Mti1234567890- | Vendor |

  @positiveTest @negativeTest @verify @rejected
  Scenario: TCA-203 - TCA-204 User checks DR status rejected
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User checks DR status rejected
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-252 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @negativeTest @verify @approved
  Scenario: TCA-205 - TCA-206 User checks DR status approved
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User checks DR status approved
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-253 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @negativeTest @verify @popupValidationSummary @SN
  Scenario: TCA-207 User checks Validation Summary and SN list
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User checks Validation Summary and SN list "<roles>"
    Examples:
      | TCID      | email                       | password       | roles             |
      | TC-ID-254 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader  |
      | TC-ID-255 | vendor_visionet_wh@mail.com | Mti1234567890- | Vendor Pemasangan |

  @positiveTest @verifyPhotoUploaded @newsReport
  Scenario: TCA-208 User opens SN list and news report
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User opens SN list and news report "<roles>"
    Examples:
      | TCID      | email                       | password       | roles             |
      | TC-ID-256 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader  |
      | TC-ID-257 | vendor_visionet_wh@mail.com | Mti1234567890- | Vendor Pemasangan |
      | TC-ID-258 | invent.staff@mail.com       | Mti1234567890- | Inventory Staff   |

  @positiveTest @receiveDR @onDelivery
  Scenario: TCA-209 User opens SN list and news report
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User wants to receive DR
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-259 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @logReceived @detailBankAssets
  Scenario: TCA-210 User checks received log and bank assets
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User checks received log and bank assets
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-260 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @validate
  Scenario: TCA-211 - TCA-213 User checks validate page for received status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User checks validate page for received status
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-261 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @logValidated
  Scenario: TCA-214 User checks validate log activity
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User checks validate log activity
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-262 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @validateSN @matchedUnmatched
  Scenario: TCA-215 User checks matched and unmatched serial number validations
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the distribution return submenu
    And User checks matched and unmatched serial number validations
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-263 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @positiveTest @downloadDR @unFilters
  Scenario: TCA-216 User wants to download unfiltered DR list
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the bank asset submenu
    And User wants to download unfiltered DR list
    Examples:
      | TCID      | email                       | password       |
      | TC-ID-264 | inventoryleader@getnada.com | Mti1234567890- |
      | TC-ID-265 | opetepro@gmail.com          | Mti1234567890- |

  @positiveTest @pagination @bankassets
  Scenario: TCA-217 User wants to navigate between pagination pages
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the bank asset submenu
    And User wants to navigate between pagination pages bank asset
    Examples:
      | TCID      | email                       | password       |
      | TC-ID-266 | inventoryleader@getnada.com | Mti1234567890- |

  @positiveTest @suggestions @bankassets
  Scenario: TCA-218 - TCA-220, TCA-222 User wants to navigate between pagination pages
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the bank asset submenu
    And User checks suggestions for SN, MID, and Latest SP "<SN>" "<MID>" "<latestSP>" "<postCode>"
    Examples:
      | TCID      | email                       | password       | SN  | MID | latestSP | postCode |
      | TC-ID-267 | inventoryleader@getnada.com | Mti1234567890- | sim | 123 | GST      | 10220    |
      | TC-ID-268 | inventoryleader@getnada.com | Mti1234567890- | si  | 12  | GS       | 1022     |

  @positiveTest @downloadBankAssets
  Scenario: TCA-221 User accesses asset bank details and downloads
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the bank asset submenu
    And User accesses asset bank details and downloads
    Examples:
      | TCID      | email                       | password       |
      | TC-ID-269 | inventoryleader@getnada.com | Mti1234567890- |

  @positiveTest @availabilityFilters @bankAssets
  Scenario: TCA-223 - TCA-232 User checks availability of asset bank filters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the bank asset submenu
    And User checks availability of asset bank filters
    Examples:
      | TCID      | email                       | password       |
      | TC-ID-270 | inventoryleader@getnada.com | Mti1234567890- |

  @positiveTest @bulkUpload @bankAssets
  Scenario: TCA-233 User attempts bulk upload and checks asset bank list
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the bank asset submenu
    And User attempts bulk upload and checks asset bank list
    Examples:
      | TCID      | email                       | password       |
      | TC-ID-271 | inventoryleader@getnada.com | Mti1234567890- |

