@modul5
Feature: Module 5 IMS Project Yokke

  # @postiveTest @negativeTest @accessSOplanningmonitoring
  # Scenario: TCA-001 User wants to access SO planning monitoring and try to create
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User wants to access SO planning monitoring and try to create "<roles>"
  #   Examples:
  #     |  TCID     |        email                |     password     |        roles      |
  #     | TC-ID-001 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |
  #     | TC-ID-002 | vendor_visionet_wh@mail.com |  Mti1234567890-  | Vendor Pemasangan |

  # @postiveTest @filterbyproducttype
  # Scenario: TCA-002 User wants to filter by product type
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User wants to filter by product type
  #   Examples:
  #     |  TCID     |        email                |     password     |        roles      |
  #     | TC-ID-003 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |
  #     | TC-ID-004 | vendor_visionet_wh@mail.com |  Mti1234567890-  | Vendor Pemasangan |

  # @postiveTest @filterbyapprovalstatus
  # Scenario: TCA-003 user wants to filter by approval status
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User wants to filter by approval status "<approvalStatus>"
  #   Examples:
  #     |  TCID     |        email                |     password     |        roles      | approvalStatus |
  #     | TC-ID-005 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |     Approved   |
  #     | TC-ID-006 | opetepro@gmail.com |  Mti1234567890-  |  Inventory Leader |     Rejected   |
  #     | TC-ID-007 | doleader@mail.com |  Mti1234567890-  |  Delivery Operation Leader |Waiting Approval|

  # @postiveTest @filterbysostatus
  # Scenario: TCA-004 User wants to filter by so status
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User wants to filter by so status "<soStatus>"
  #   Examples:
  #     |  TCID     |        email                |     password     |        roles      | soStatus |
  #     | TC-ID-008 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader | Not Start|
  #     | TC-ID-009 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader | On Going |
  #     | TC-ID-010 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader | Ended    |
  #     | TC-ID-011 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader | Cancelled|

  # @postiveTest @negativeTest @suggestionvendorname
  # Scenario: TCA-005 User wants to check the suggestion vendor name
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User wants to check the suggestion vendor name "<vendorName>"
  #   Examples:
  #     |  TCID     |        email                |     password     |        roles      |      vendorName   |
  #     | TC-ID-012 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |         VI        |
  #     | TC-ID-013 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |        VIS        |
  #     | TC-ID-014 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |VISIONET PEMASANGAN|

  # @postiveTest @openModalSelectedVendor @SelectedWarehouse @SelectedServicePoint
  # Scenario: TCA-006 User checks the validation of the planning distribution table
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User checks the validation of the planning distribution table "<Selected>"
  #   Examples:
  #     |  TCID     |        email                |     password     |       Selected       |
  #     | TC-ID-015 | inventoryleader@getnada.com |  Mti1234567890-  |   SELECTED_VENDOR    |
  #     | TC-ID-016 | inventoryleader@getnada.com |  Mti1234567890-  |  SELECTED_WAREHOUSE  |
  #     | TC-ID-017 | inventoryleader@getnada.com |  Mti1234567890-  |SELECTED_SERVICE_POINT|

  # @postiveTest @openModalSelectedAll
  # Scenario: TCA-007 User checks the validation of the planning distribution table value all
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User checks the validation of the planning distribution table value all "<Selected>"
  #   Examples:
  #     |  TCID     |        email                |     password     |       Selected       |
  #     | TC-ID-018 | inventoryleader@getnada.com |  Mti1234567890-  |          ALL         |

  # @postiveTest @approvalstatus @sortbyrole
  # Scenario: TCA-008 User checks based on approval status role and creation date
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User checks based on approval status role and creation date "<roles>" "<approvalStatus>"
  #   Examples:
  #     |  TCID     |        email                |     password     |     approvalStatus   |        roles.     |
  #     | TC-ID-019 | inventoryleader@getnada.com |  Mti1234567890-  |    Waiting Approval  | Inventory Leader  |
  #     | TC-ID-020 |    invent.staff@mail.com    |  Mti1234567890-  |        Rejected      | Inventory Staff   |
  #     | TC-ID-021 | vendor_visionet_wh@mail.com |  Mti1234567890-  |                      | Vendor Pemasangan |

  # @postiveTest @detailWaitingApproval
  # Scenario: TCA-009 User checks planning monitoring details by status
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User checks planning monitoring details by status "<approvalStatus>"
  #   Examples:
  #     |  TCID     |        email                |     password     |        roles      | approvalStatus |
  #     | TC-ID-022 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |     Approved   |
  #     | TC-ID-023 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |     Rejected   |
  #     | TC-ID-024 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |Waiting Approval|

  # @postiveTest @downloadPlanningMonitoring @byApprovalStatus
  # Scenario: TCA-010 User downloads planning distribution by approval status
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User downloads planning distribution by approval status "<approvalStatus>"
  #   Examples:
  #     |  TCID     |        email                |     password     |        roles      | approvalStatus |
  #     | TC-ID-025 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |     Approved   |
  #     | TC-ID-026 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |     Rejected   |
  #     | TC-ID-027 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |Waiting Approval|

  # @postiveTest @downloadPlanningMonitoring @bySOStatus
  # Scenario: TCA-011 User downloads planning distribution by so status
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User downloads planning distribution by so status "<soStatus>"
  #   Examples:
  #     |  TCID     |        email                |     password     |        roles      |     soStatus   |
  #     | TC-ID-028 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |    Not Start   |
  #     | TC-ID-029 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |     On Going   |
  #     | TC-ID-030 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |      Ended     |
  #     | TC-ID-031 | inventoryleader@getnada.com |  Mti1234567890-  |  Inventory Leader |    Cancelled   |

  # @postiveTest @downloadPlanningMonitoring @bySOStatus
  # Scenario: TCA-012 Vendor downloads planning distribution by so status
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And Vendor downloads planning distribution by so status "<soStatus>"
  #   Examples:
  #     |  TCID     |        email                |     password     |        roles      |     soStatus   |
  #     | TC-ID-032 | inventoryleader@getnada.com |  Mti1234567890-  | Vendor Pemasangan |    Not Start   |
  #     | TC-ID-033 | inventoryleader@getnada.com |  Mti1234567890-  | Vendor Pemasangan |     On Going   |
  #     | TC-ID-034 | vendor_visionet_wh@mail.com |  Mti1234567890-  | Vendor Pemasangan |      Ended     |
  #     | TC-ID-035 | vendor_visionet_wh@mail.com |  Mti1234567890-  | Vendor Pemasangan |    Cancelled   |

  # @postiveTest @rowsPerPage @pagination
  # Scenario: TCA-013 User checks row button disable and pagination
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User checks row button disable and pagination
  #   Examples:
  #     |  TCID     |        email                |     password     |
  #     | TC-ID-036 | inventoryleader@getnada.com |  Mti1234567890-  |

  # @postiveTest @negativeTest @createSO @validationCreateSO
  # Scenario: TCA-014 User wants to create a stock opname and check all validations
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User wants to create a stock opname and check all validations "<files>"
  #   Examples:
  #     |  TCID     |        email                |     password     |         files       |
  #     | TC-ID-037 | inventoryleader@getnada.com |  Mti1234567890-  | Unmatch Format File |
  #     | TC-ID-038 | inventoryleader@getnada.com |  Mti1234567890-  |    Large Size File  |
  #     | TC-ID-039 | inventoryleader@getnada.com |  Mti1234567890-  |       Match File    |

  # @postiveTest @negativeTest @createSO @validationCreateSO
  # Scenario: TCA-015 User wants to create a stock opname
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User wants to create a stock opname
  #   Examples:
  #     |  TCID     |            email            |     password     |
  #     | TC-ID-040 | inventoryleader@getnada.com |  Mti1234567890-  |
  #     | TC-ID-041 |     invent.staff@mail.com   |  Mti1234567890-  |

  # @postiveTest @negativeTest @createSO @validationCreateSO
  # Scenario: TCA-016 - TCA-018 User wants to create SO Planning with various assignment and product types
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User wants to create SO Planning with various assignment and product types "<assignment>" "<assignmentType>" "<productType>"
  #   Examples:
  #     |  TCID     |            email            |     password     | assignmentType | productType |   assignment  |
  #     | TC-ID-042 | inventoryleader@getnada.com |  Mti1234567890-  |     Custom     |      EDC    | Custom        |
  #     | TC-ID-043 |     invent.staff@mail.com   |  Mti1234567890-  |      All       |    Dongle   | All           |
  #     | TC-ID-044 |     invent.staff@mail.com   |  Mti1234567890-  |  Multi Vendor  |    Dongle   | Multi Vendor  |

  # @postiveTest @activyHistory @cancelled
  # Scenario: TCA-019 - TCA-020 User checks cancellations and activity history
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User checks cancellations and activity history
  #   Examples:
  #     |  TCID     |        email                |     password     |
  #     | TC-ID-045 | inventoryleader@getnada.com |  Mti1234567890-  |
  #     | TC-ID-046 | inventoryleader@getnada.com |  Mti1234567890-  |
  #     | TC-ID-047 | inventoryleader@getnada.com |  Mti1234567890-  |

  # @postiveTest @checkSOStatus @ApprovalStatus @detailSO
  # Scenario: TCA-021 User checks SO details and approval status
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User checks SO details and approval status
  #   Examples:
  #     |  TCID     |        email                |     password     |
  #     | TC-ID-048 | inventoryleader@getnada.com |  Mti1234567890-  |
  #     | TC-ID-049 |     invent.staff@mail.com   |  Mti1234567890-  |
  #     | TC-ID-050 |   opetepro@gmail.com        |  Mti1234567890-  |

  # @postiveTest @detailSO @enableDownload @etc
  # Scenario: TCA-022 User checks SO details More, Action, Download
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User "<TCID>" checks SO details More, Action, Download "<approvalStatus>" "<soStatus>"
  #   Examples:
  #     |  TCID     |             email           |     password     | soStatus | approvalStatus |
  #     | TC-ID-051 | inventoryleader@getnada.com |  Mti1234567890-  | Not Start|    Approved    |
  #     | TC-ID-052 |     invent.staff@mail.com   |  Mti1234567890-  | Not Start|    Rejected    |
  #     | TC-ID-053 |     invent.staff@mail.com   |  Mti1234567890-  | Not Start|Waiting Approval|
  #     | TC-ID-054 | inventoryleader@getnada.com |  Mti1234567890-  |   Ended  |    Approved    |

  # @postiveTest @detailSO @enableDownload @etc
  # Scenario: TCA-023 User opens SO result
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the SO planning monitoring sub menu
  #   And User opens SO result
  #   Examples:
  #     |  TCID     |             email           |     password     |
  #     | TC-ID-055 | inventoryleader@getnada.com |  Mti1234567890-  |


  @postiveTest @detailSO
  Scenario: TCA-024 Check SO Result condition unmatch, good, complete
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the SO planning monitoring sub menu
    And User check SO Result with condition unmatch, good, complete and incomplete
    Examples:
      | TCID      | email                       | password       |
      | TC-ID-056 | inventoryleader@getnada.com | Mti1234567890- |

  @postiveTest @detailSO
  Scenario: TCA-025 Check SO Result condition unmatch, damage, complete
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the SO planning monitoring sub menu
    And User check SO Result with condition unmatch, damage, complete and incomplete
    Examples:
      | TCID      | email                       | password       |
      | TC-ID-055 | inventoryleader@getnada.com | Mti1234567890- |

  @postiveTest @detailSO
  Scenario: TCA-026 User check value in so result table for EDC product
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the SO planning monitoring sub menu
    And User check value in so result table for EDC product
    Examples:
      | TCID      | email                       | password       |
      | TC-ID-055 | inventoryleader@getnada.com | Mti1234567890- |

  @postiveTest @detailSO
  Scenario: TCA-027 User check value in so result table for non EDC product
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the SO planning monitoring sub menu
    And User check value in so result table for non EDC product
    Examples:
      | TCID      | email                       | password       |
      | TC-ID-055 | inventoryleader@getnada.com | Mti1234567890- |

  @postiveTest @detailSO
  Scenario: TCA-028 User check and download data so result
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the SO planning monitoring sub menu
    Then User check SO result section
    Then User download data so result
    And User click field document
    Examples:
      | TCID      | email                   | password       |
      | TC-ID-055 | akun_mti_51@yokke.co.id | Mti1234567890- |

  @postiveTest @detailSO
  Scenario: TCA-029 The SO Task remains incomplete
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the SO planning monitoring sub menu
    And User opens SO result

    Examples:
      | TCID      | email                       | password       |
      | TC-ID-055 | inventoryleader@getnada.com | Mti1234567890- |

  @postiveTest @detailSO
  Scenario: TCA-030 User check Row per Page - SO Result Section
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the SO planning monitoring sub menu
    And User check data amount so result less than equal 50
    Examples:
      | TCID      | email                       | password       |
      | TC-ID-055 | inventoryleader@getnada.com | Mti1234567890- |


# @postiveTest @detailSO @enableDownload @etc
# Scenario: TCA-031 User check button edit and cancel so planning
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User enters the SO planning monitoring sub menu
#   And User check button edit and cancel so planning
#   Examples:
#     | TCID      | email                       | password       | statusSO                  | approvalStatus |
#     | TC-ID-116 | inventoryleader@getnada.com | Mti1234567890- | Procurement Leader        | Not Start      |
#     | TC-ID-117 | opetepro@gmail.com          | Mti1234567890- | Operational techpro       | Ended          |
#     | TC-ID-117 | doleader@mail.com           | Mti1234567890- | Delivery Operation Leader | Approved       |

# @postiveTest @detailSO @enableDownload @etc
# Scenario: TCA-032 User opens SO result
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User enters the SO planning monitoring sub menu
#   And User opens SO result
#   Examples:
#     | TCID      | email                       | password       |
#     | TC-ID-055 | inventoryleader@getnada.com | Mti1234567890- |

# @postiveTest @detailSO @enableDownload @etc
# Scenario: TCA-033 User opens SO result
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User enters the SO planning monitoring sub menu
#   And User opens SO result
#   Examples:
#     | TCID      | email                       | password       |
#     | TC-ID-055 | inventoryleader@getnada.com | Mti1234567890- |


