@modul2
Feature: Module 2 IMS Project Yokke

  @postiveTest @createContract
  Scenario: TCA-001 User "<user>" wants to create a contract with the FMS or Sewa type
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User creates a contract with product type "<typeProduct>"
    And User verifies that the contract status is correct "<appStatus>" and "<status>"
    And User verifies that history activity that contract create by "<user>" and action "<action>"
    Examples:
      | TCID      | user      | email             | password       | typeProduct | appStatus        | status   | action |
      | TC-ID-001 | prc staf  | prc_staf@mail.com | Mti1234567890- | FMS         | Waiting Approval | Inactive | Create |
      | TC-ID-002 | prc staf  | prc_staf@mail.com | Mti1234567890- | Sewa        | Waiting Approval | Inactive | Create |

  @negativeTest @createContract
  Scenario: TCA-002 User "<user>" wants to create a contract 
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User cant creates a contract because the button is disable
    Examples:
      | TCID      | user        | email             | password      | 
      | TC-ID-003 | prc leader  | prc_lead@mail.com | Mti12345!@#$% | 
  
  @postiveTest @negativeTest @filterByVendor
  Scenario: TCA-003 Minimum 3 characters required in "<field>" field
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to filter by Contract status "<suggestions>"
    Examples:
      | TCID      | email             | password       | roles              | suggestions |
      | TC-ID-004 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Active      |
      | TC-ID-005 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Staff  | Inactive    |
      | TC-ID-006 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Staff  | All         |
      | TC-ID-007 | prc_staf@mail.com | Mti1234567890- | Procurement Leader | Active      |
      | TC-ID-008 | prc_staf@mail.com | Mti1234567890- | Procurement Staff  | Inactive    |
      | TC-ID-009 | prc_staf@mail.com | Mti1234567890- | Procurement Staff  | All         |

  @postiveTest @filterBasedOnContract
  Scenario: TCA-004 User wants to search for a contract by contract number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to search for a contract "<contract>"
    Examples:
      | TCID      | email             | password       | roles             | contract      |
      | TC-ID-005 | prc_staf@mail.com | Mti1234567890- | Procurement Staff | automation-01 |

  @postiveTest @verifyLoginByRoles
  Scenario: TCA-004 Verify user authorization for the contract submenu
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Verify user authorization for the contract submenu
    Examples:
      | TCID       | email                       | password       | roles                          |
      | TC-ID-0006 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader               |
      | TC-ID-0007 | opetepro@gmail.com          | Mti1234567890- | Operational Technology Project |
      | TC-ID-0008 | asset_budget@mail.com       | Mti1234567890- | Aset Budget and Planning       |

  @postiveTest @pagination
  Scenario: TCA-005 User wants to navigate between pages
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to navigate between pages
    Examples:
      | TCID      | email             | password       | roles             |
      | TC-ID-009 | prc_staf@mail.com | Mti1234567890- | Procurement Staff |

  @postiveTest @downloadList @noFilters
  Scenario: TCA-006 User wants to download the contract list without any filters applied
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to download the full contract list
    Examples:
      | TCID      | email             | password       | roles             |
      | TC-ID-010 | prc_staf@mail.com | Mti1234567890- | Procurement Staff |

  @postiveTest @downloadList @activeFilter
  Scenario: TCA-007 User wants to download the contract list with active filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to download by filter active
    Examples:
      | TCID      | email             | password       | roles             |
      | TC-ID-011 | prc_staf@mail.com | Mti1234567890- | Procurement Staff |

  @postiveTest @downloadList @inactiveFilter
  Scenario: TCA-008 User wants to download the contract list with inactive filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to download by filter inactive
    Examples:
      | TCID      | email             | password       | roles             |
      | TC-ID-012 | prc_staf@mail.com | Mti1234567890- | Procurement Staff |

  @postiveTest @downloadList @waitingApproval
  Scenario: TCA-009 User wants to download contracts with Waiting Approval status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Download contracts with waiting approval status
    Examples:
      | TCID      | email             | password       | roles             |
      | TC-ID-013 | prc_staf@mail.com | Mti1234567890- | Procurement Staff |

  @postiveTest @downloadList @approved
  Scenario: TCA-010 User wants to download contracts with approved status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Download contracts with approved status
    Examples:
      | TCID      | email             | password       | roles             |
      | TC-ID-014 | prc_staf@mail.com | Mti1234567890- | Procurement Staff |

  @postiveTest @downloadList @rejected
  Scenario: TCA-011 User wants to download contracts with rejected status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Download contracts with rejected status
    Examples:
      | TCID      | email             | password       | roles             |
      | TC-ID-015 | prc_staf@mail.com | Mti1234567890- | Procurement Staff |

  @postiveTest @downloadList @searchByContract
  Scenario: TCA-012 User wants to download the contract based on the contract number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to download contract by contract "<contract>" number
    Examples:
      | TCID      | email             | password      | roles              | contract      |
      | TC-ID-016 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader | Automation-01 |

  @postiveTest @downloadList @searchByVendor
  Scenario: TCA-013 User wants to download contract by vendor name
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to download contract by vendor name "<vendor>"
    Examples:
      | TCID      | email             | password      | roles              | vendor         |
      | TC-ID-017 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader | Vendor Testing |

  @postiveTest @downloadList @dateRange
  Scenario: TCA-014 User downloads contract by date range filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User downloads contract by date range
    Examples:
      | TCID     | email             | password      | roles              |
      | TC-ID-18 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @postiveTest @emptyState
  Scenario: TCA-015 User wants to view contract list in empty state
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to view contract list in empty state "<vendor>"
    Examples:
      | TCID      | email             | password      | roles              | vendor      |
      | TC-ID-019 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader | abcdefghjkl |

  @postiveTest @detailWaitingApproval
  Scenario: TCA-016 View contract details with status waiting approval
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And View contract details with status waiting approval "<status>"
    Examples:
      | TCID      | email                     | password       | roles                          | status           |
      | TC-ID-020 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               | Waiting Approval |
      | TC-ID-021 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project | Waiting Approval |
      | TC-ID-022 | asset_budget@mail.com     | Mti1234567890- | Aset Budget and Planning       | Waiting Approval |

  @postiveTest @detailApproved
  Scenario: TCA-017 View contract details with status approved
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And View contract details with status approved "<status>"
    Examples:
      | TCID      | email                     | password       | roles                          | status   |
      | TC-ID-023 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               | Approved |
      | TC-ID-024 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project | Approved |
      | TC-ID-025 | asset_budget@mail.com     | Mti1234567890- | Aset Budget and Planning       | Approved |

  @postiveTest @detailRejected
  Scenario: TCA-018 View contract details with status rejected
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And View contract details with status rejected "<status>"
    Examples:
      | TCID      | email                     | password       | roles                          | status   |
      | TC-ID-026 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               | Rejected |
      | TC-ID-027 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project | Rejected |
      | TC-ID-028 | asset_budget@mail.com     | Mti1234567890- | Aset Budget and Planning       | Rejected |

  @postiveTest @sequenceDate @Verify
  Scenario: TCA-019 Verify data sequence on the contract
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Verify data sequence on the contract
    Examples:
      | TCID      | email                       | password       | roles            |
      | TC-ID-029 | inventoryleader@getnada.com | Mti1234567890- | Inventory Leader |

  @postiveTest @sequenceStatus @Verify
  Scenario: TCA-020 Verify Contract data as Procurement Leader : Waiting > Approved > Rejected
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Verify data sequence on the contract status as leader
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-030 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @postiveTest @sequenceStatus @Verify
  Scenario: TCA-021 Verify Contract data as Procurement Staff : Rejected > Waiting > Approved
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Verify data sequence on the contract status as staff
    Examples:
      | TCID      | email             | password       | roles             |
      | TC-ID-031 | prc_staf@mail.com | Mti1234567890- | Procurement Staff |

  @postiveTest @sequenceDate @Verify
  Scenario: TCA-022 Verify contract page order: Business Asset, Plan, Ops Tech Project
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Verify data sequence on the contract as business asset and ops tech project
    Examples:
      | TCID      | email                 | password       | roles                          |
      | TC-ID-032 | opetepro@gmail.com    | Mti1234567890- | Operational Technology Project |
      | TC-ID-033 | asset_budget@mail.com | Mti1234567890- | Aset Budget and Planning       |

  @postiveTest @addProduct
  Scenario: TCA-023 User wants to add product during contract creation
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to add product <product> during contract creation "<contract>"
    Examples:
      | TCID        | email             | password       | roles              | contract              | product |
      | TC-ID-034-1 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Automation-Contract-5 | 1       |
      | TC-ID-034-2 | prc_staf@mail.com | Mti1234567890- | Procurement Staff  | Automation-Contract-6 | 1       |
      | TC-ID-035-1 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Automation-Contract-5 | 2       |
      | TC-ID-035-2 | prc_staf@mail.com | Mti1234567890- | Procurement Staff  | Automation-Contract-6 | 2       |

  @postiveTest @addProduct
  Scenario: TCA-023 User wants to delete product after add product during contract creation
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to delete product after add product during contract creation "<contract>"
    Examples:
      | TCID        | email             | password       | roles              | contract              |
      | TC-ID-034-1 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Automation-Contract-5 |
      | TC-ID-034-2 | prc_staf@mail.com | Mti1234567890- | Procurement Staff  | Automation-Contract-6 |

  @postiveTest @addBuffer
  Scenario: TCA-024 User wants to add buffer during contract creation
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to add buffer during contract creation "<contract>"
    Examples:
      | TCID      | email             | password       | roles              | contract              |
      | TC-ID-036 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Automation-Contract-5 |
      | TC-ID-037 | prc_staf@mail.com | Mti1234567890- | Procurement Staff  | Automation-Contract-6 |

  @postiveTest @approvedContract
  Scenario: TCA-025 Procurement leader wants to approve contract
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Procurement leader wants to approve contract "<status>"
    Examples:
      | TCID      | email             | password      | roles              | status           |
      | TC-ID-038 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader | Waiting Approval |

  @postiveTest @rejectedContract
  Scenario: TCA-026 Procurement leader wants to rejected contract
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Procurement leader wants to rejected contract "<status>"
    Examples:
      | TCID      | email             | password      | roles              | status           |
      | TC-ID-039 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader | Waiting Approval |

  @postiveTest @approvedAdendum
  Scenario: TCA-027 Procurement leader wants to approve contract from adendum
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Procurement leader wants to approve contract from adendum "<status>"
    Examples:
      | TCID      | email             | password      | roles              | status   |
      | TC-ID-040 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader | Approved |

  # @postiveTest @approvedAdendum
  # Scenario: TCA-028 Procurement leader wants to approve contract from adendum
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User enters the contract submenu
  #   And Procurement leader wants to approve contract from adendum "<status>"
  #   Examples:
  #     | TCID      | email             | password      | roles              | status   |
  #     | TC-ID-041 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader | Approved |

  @postiveTest @rejectedAdendum
  Scenario: TCA-029 Procurement leader wants to reject contract from adendum
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Procurement leader reject contract from adendum
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-042 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @postiveTest @searchNoFilters
  Scenario: TCA-030 Click the search button without applying any filters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Search button without applying any filters
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-043 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @postiveTest @cancelPages
  Scenario: TCA-031 Cancel on create, edit, and approval pages
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Cancel on create edit and approval pages
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-044 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @postiveTest @checkNoContract
  Scenario: TCA-032 Check contract number on edit page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Check contract number on edit page
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-045 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @postiveTest @Recreate
  Scenario: TCA-033 Recreate rejected contract
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Recreate rejected contract
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-046 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @postiveTest @toggleActiveOrInactive
  Scenario: TCA-034 toggle between active and inactive
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And Toggle between active and inactive
    Examples:
      | TCID      | email             | password       | roles             |
      | TC-ID-047 | prc_staf@mail.com | Mti1234567890- | Procurement Staff |

  @postiveTest @cancelInPopupConfirmation
  Scenario Outline: TCA-035 Click icon x on Pop-up approval confirmation data contract
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    Then User Click the eye icon on one of the contracts with approval status: waiting approval
    And After popup confirmation shown, click cancel button then click icon x
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-048 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @postiveTest @iconXInPopupConfirmation
  Scenario Outline: TCA-036 Click Cancel on Pop-up approval confirmation data contract
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    Then User Click the eye icon on one of the contracts with approval status: waiting approval
    And After reject confirmation shown, click cancel button then click icon x
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-049 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @negativeTest @verifiyPagination
  Scenario Outline: TCA-037 Verify forward and backward button pagination
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    Then User Click first page and last page in pagination
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-050 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @negativeTest @emptyFieldContract
  Scenario Outline: TCA-038 Leave all fields blank
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    Then User Leave all fields blank on the Create Contract page
    And User input all fields except date
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-051 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @negativeTest @emptyFieldContract
  Scenario Outline: TCA-039 Leave blank in product field
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    Then User input all fields except product
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-052 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @negativeTest @emptyFieldContract
  Scenario Outline: TCA-040 Leave blank in vendor name field
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User input all fields except vendor name
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-053 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @negativeTest @emptyFieldContract
  Scenario Outline: TCA-041 Leave blank in main product qty field
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User input all fields except main product quantity
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-054 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @negativeTest @emptyFieldContract
  Scenario Outline: TCA-042 Leave blank in buffer product quantity field
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User input all fields except buffer product quantity
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-055 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @negativeTest @sameContractName
  Scenario Outline: TCA-043 Fill product and type name with same name
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User input product and type name fields with same name
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-056 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @negativeTest @ChangeDate
  Scenario Outline: TCA-044 Change the contract's End Date to before the Start Date
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User Change the contract's End Date to before the Start Date
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-057 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @negativeTest @RejectApproval @ApprovalPage
  Scenario Outline: TCA-045 Reject approval contract without inputting the Reason field
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User Reject approval contract without inputting the Reason field
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-058 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @negativeTest @MaximumContractNumber
  Scenario Outline: TCA-046 Contract number and remarks exceeding the maximum character
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User Input the contract number and remarks exceeding the maximum character length
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-059 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @negativeTest @sameContractName
  Scenario Outline: TCA-047  The same contract number as the registered
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User Input the same contract number as the registered contract number
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-060 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @negativeTest @inputOtherThanNumber
  Scenario Outline: TCA-048 Input other than numbers in the Product QTY field
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User Input other than numbers in the Product QTY field
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-061 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @negativeTest @dataNotRegistered
  Scenario Outline: TCA-049 Search contract numbers that are not registered
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User Search for contract numbers that are not registered
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-062 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @negativeTest @dataNotRegistered
  Scenario Outline: TCA-050 Search vendor names that are not registered
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User Search for vendor names that are not registered
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-063 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @negativeTest @suggestionFilter
  Scenario Outline: TCA-051 filter vendor name and contract number less than 3 characters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User filter vendor name and contract number less than 3 characters
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-064 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @negativeTest @dataNotRegistered
  Scenario Outline: TCA-052 Download contract that does not have data in the search results
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User click the download button on the contract page that does not have data in the search results
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-065 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @negativeTest @dataNotRegistered
  Scenario Outline: TCA-053 Check no data found in purchase order list
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User Check no data found in purchase order list
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-066 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest @dataNotRegistered
  Scenario Outline: TCA-054 Search PO by PO Completion
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User Search PO by PO Completion "<poCompletion>"
    Examples:
      | TCID      | email             | password       | roles              | poCompletion |
      | TC-ID-067 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Complete     |
      | TC-ID-068 | prc_staf@mail.com | Mti1234567890- | Procurement Staff  | Ongoing      |

  @positiveTest @FilterByApprovalStatus
  Scenario Outline: TCA-055 Search PO by Approval status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User Search PO by Approval status "<approvalStatus>"
    Examples:
      | TCID      | email             | password       | roles              | approvalStatus   |
      | TC-ID-069 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Waiting Approval |
      | TC-ID-070 | prc_staf@mail.com | Mti1234567890- | Procurement Staff  | Approved         |
      | TC-ID-071 | prc_staf@mail.com | Mti1234567890- | Procurement Staff  | Rejected         |


  @positiveTest  @FilterByVendorName
  Scenario Outline: TCA-056 Search PO by Vendor Name
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User search PO by Vendor Name
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-072 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest  @FilterByPOCreatedDate
  Scenario Outline: TCA-057 Search PO by PO Created Date
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User search PO by PO Created Date
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-073 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest  @FilterByContractNumber
  Scenario Outline: TCA-058 Search PO by Contract Number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User search PO by Contract Number
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-074 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest  @AllFilter
  Scenario Outline: TCA-059 Search PO using all filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User search PO using all filter
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-075 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest  @noFilter
  Scenario Outline: TCA-060 Click search without using filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User click search without using filter
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-076 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @positiveTest  @downloadFilterByApprovalStatus
  Scenario Outline: TCA-061 Download PO without filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User download PO without filter
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-077 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @positiveTest
  Scenario Outline: TCA-062 Create PO with standar type
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User create PO with standar type
    Examples:
      | TCID      | email             | password       | roles              |
      | TC-ID-078 | prc_staf@mail.com | Mti1234567890- | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-063 Create PO with special type
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User create PO with special type
    Examples:
      | TCID      | email             | password       | roles              |
      | TC-ID-079 | prc_staf@mail.com | Mti1234567890- | Procurement Leader |


  @positiveTest  @downloadFilterByApprovalStatus
  Scenario Outline: TCA-064 Download CSV by filter Approval Status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User should see downloaded CSV with APPROVAL STATUS equals "<approvalStatus>"
    Examples:
      | TCID      | email             | password      | roles              | approvalStatus   |
      | TC-ID-080 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader | Waiting Approval |
      | TC-ID-081 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader | Rejected         |
      | TC-ID-082 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader | Approved         |

  @positiveTest
  Scenario Outline: TCA-065 Download CSV by filter PO COMPLETION Status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User should see downloaded CSV with PO COMPLETION STATUS equals "<poCompletion>"
    Examples:
      | TCID      | email             | password      | roles              | poCompletion |
      | TC-ID-083 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader | Complete     |
      | TC-ID-084 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader | Ongoing      |

  @positiveTest
  Scenario Outline: TCA-066 Download CSV by filter PO Number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User should see downloaded CSV by filter PO Number
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-085 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @positiveTest
  Scenario Outline: TCA-067 Download CSV by filter Vendor Name
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User should see downloaded CSV by filter Vendor Name
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-086 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-068 Download CSV by filter Contract Number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User should see downloaded CSV by filter Contract Number
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-087 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-069 Download CSV by filter PO Created Date
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User should see downloaded CSV by filter PO Created Date
    Examples:
      | TCID      | email             | password       | roles              |
      | TC-ID-088 | prc_staf@mail.com | Mti1234567890- | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-070 Create PO standar more than 1 batch
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User create PO standar more than 1 batch
    Examples:
      | TCID      | email             | password       | roles              |
      | TC-ID-089 | prc_staf@mail.com | Mti1234567890- | Procurement Leader |


  @positiveTest
  Scenario Outline: TCA-071 Check PO qty based on the Contract created (PO Standar)
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    Then User create first PO standar
    And User create second PO and check PO qty based on the Contract created PO Standar
    Examples:
      | TCID      | email             | password       | roles              |
      | TC-ID-090 | prc_staf@mail.com | Mti1234567890- | Procurement Leader |


  @positiveTest
  Scenario Outline: TCA-072 Check PO qty based on the Contract created (PO Khusus)
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    Then User create first PO khusus
    And User create second PO and check PO qty based on the Contract created PO Khusus
    Examples:
      | TCID      | email             | password       | roles              |
      | TC-ID-091 | prc_staf@mail.com | Mti1234567890- | Procurement Leader |


  @positiveTest
  Scenario Outline: TCA-073 Upload multiple PO attachment
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can upload multiple PO attachment
    Examples:
      | TCID      | email             | password       | roles              |
      | TC-ID-092 | prc_staf@mail.com | Mti1234567890- | Procurement Leader |


  @positiveTest
  Scenario Outline: TCA-074 Delete uploaded file
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can delete uploaded file
    Examples:
      | TCID      | email             | password       | roles              |
      | TC-ID-093 | prc_staf@mail.com | Mti1234567890- | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-075 Search PO by Contract Number with a minimum input of 3 characters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User search PO by Contract Number with a minimum input of 3 characters
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-094 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-076 Search PO by Vendor Name with a minimum input of 3 characters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User search PO by Vendor Name with a minimum input of 3 characters
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-095 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @positiveTest
  Scenario Outline: TCA-077 Search PO by PO Number with a minimum input of 3 characters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User search PO by PO Number with a minimum input of 3 characters
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-096 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @positiveTest
  Scenario Outline: TCA-078 Check the data displayed by each role
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User Check the data displayed by each role and "<Category>"
    Examples:
      | TCID      | email                        | password       | roles               | Category |
      | TC-ID-097 | prc_lead@mail.com            | Mti12345!@#$%  | Procurement Leader  | Outgoing |
      | TC-ID-098 | prc_staf@mail.com            | Mti1234567890- | Procurement Staff   | Outgoing |
      | TC-ID-099 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader    | Outgoing |
      | TC-ID-100 | Invent.staff@mail.com        | Mti1234567890- | Inventory Staff     | Outgoing |
      | TC-ID-101 | asset_budget@mail.com        | Mti1234567890- | Asset budget plan   | Outgoing |
      | TC-ID-102 | opetepro@gmail.com           | Mti1234567890- | Operational techpro | Outgoing |
      | TC-ID-103 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Pengadaan    | Incoming |


  @positiveTest
  Scenario Outline: TCA-079 Add quantity for main and buffer product
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can add quantity for main and buffer product "<contract>"
    Examples:
      | TCID      | email                     | password       | roles              | contract       |
      | TC-ID-104 | prc_lead@mail.com         | Mti12345!@#$%  | Procurement Leader | Kontrak baru 5 |
      | TC-ID-105 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader   | KTR-BUFFER     |


  @positiveTest
  Scenario Outline: TCA-080 Check suggestion filter by Vendor Name at popup cari contract
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can check suggestion filter by Vendor Name at popup cari contract
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-106 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-081 Check suggestion filter by Contract number at popup cari contract
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can check suggestion filter by Contract number at popup cari contract
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-107 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @positiveTest
  Scenario Outline: TCA-082 Check Delivery Realization (No received data)
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can check Delivery Realization with no received data
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-108 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @positiveTest
  Scenario Outline: TCA-083 Check Delivery Realization (one received data)
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can check Delivery Realization with one received data
    Examples:
      | TCID      | email                 | password       | roles              |
      | TC-ID-109 | prc_staf@mail.com     | Mti1234567890- | Procurement Leader |
      | TC-ID-110 | Invent.staff@mail.com | Mti1234567890- | Inventory Staff    |


  @positiveTest
  Scenario Outline: TCA-084 Check Delivery Realization (more than one received data)
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can check Delivery Realization with more than one received data
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-111 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-085 Approve data PO
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can approve data PO with "<contract>" "<createBy>"
    Examples:
      | TCID      | email                     | password       | roles              | contract       | createBy        |
      | TC-ID-112 | prc_lead@mail.com         | Mti12345!@#$%  | Procurement Leader | PO-APPROVE-PRC | prc staf        |
      | TC-ID-113 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader   | PO-APPROVE-INV | Inventory Staff |


  @positiveTest
  Scenario Outline: TCA-086 Reject data PO
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can reject data PO with "<contract>" "<createBy>"
    Examples:
      | TCID      | email                     | password       | roles              | contract      | createBy        |
      | TC-ID-114 | prc_lead@mail.com         | Mti12345!@#$%  | Procurement Leader | PO-REJECT-PRC | prc staf        |
      | TC-ID-115 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader   | PO-REJECT-INV | Inventory Staff |


  @positiveTest
  Scenario Outline: TCA-087 Check detail po page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User "<roles>" can check detail po page by each role, "<status>" and "<button>"
    Examples:
      | TCID      | email                        | password       | roles               | status           | button    |
      | TC-ID-116 | prc_lead@mail.com            | Mti12345!@#$%  | Procurement Leader  | Waiting Approval | Back      |
      | TC-ID-117 | prc_lead@mail.com            | Mti12345!@#$%  | Procurement Leader  | Approved         | Back      |
      # | TC-ID-118 | prc_lead@mail.com | Mti12345!@#$%  |  Procurement Leader |  Rejected         | Re-Create     |
      | TC-ID-119 | prc_staf@mail.com            | Mti1234567890- | Procurement Staff   | Waiting Approval | Back      |
      | TC-ID-120 | prc_staf@mail.com            | Mti1234567890- | Procurement Staff   | Approved         | Back      |
      | TC-ID-121 | prc_staf@mail.com            | Mti1234567890- | Procurement Staff   | Rejected         | Re-Create |
      | TC-ID-122 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader    | Waiting Approval | Back      |
      | TC-ID-123 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader    | Approved         | Back      |
      | TC-ID-124 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader    | Rejected         | Re-Create |
      | TC-ID-125 | Invent.staff@mail.com        | Mti1234567890- | Inventory Staff     | Waiting Approval | Back      |
      | TC-ID-126 | Invent.staff@mail.com        | Mti1234567890- | Inventory Staff     | Approved         | Back      |
      # | TC-ID-127 | Invent.staff@mail.com         |  Mti1234567890-  |  Inventory Staff    |       Rejected    | Re-Create     |
      | TC-ID-128 | asset_budget@mail.com        | Mti1234567890- | Asset budget plan   | Waiting Approval | Back      |
      | TC-ID-129 | asset_budget@mail.com        | Mti1234567890- | Asset budget plan   | Approved         | Back      |
      | TC-ID-130 | asset_budget@mail.com        | Mti1234567890- | Asset budget plan   | Rejected         | Back      |
      | TC-ID-131 | opetepro@gmail.com           | Mti1234567890- | Operational techpro | Waiting Approval | Back      |
      | TC-ID-132 | opetepro@gmail.com           | Mti1234567890- | Operational techpro | Approved         | Back      |
      | TC-ID-133 | opetepro@gmail.com           | Mti1234567890- | Operational techpro | Rejected         | Back      |
      | TC-ID-134 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Pengadaan    | Complete         | Back      |
      | TC-ID-135 | pengadaan_cashlez@mail.com   | Mti1234567890- | Vendor Pengadaan    | Ongoing          | Back      |


  @positiveTest
  Scenario Outline: TCA-088 Search without filter in popup Cari kontrak
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can search without filter in popup Cari kontrak
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-137 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @positiveTest
  Scenario Outline: TCA-089 Search adendum and close page in popup Cari kontrak
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User search adendum "<adendum>" from main contract "<contract>" and close page in popup Cari kontrak
    Examples:
      | TCID      | email             | password      | roles              | adendum         | contract |
      | TC-ID-138 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader | Adendum ktr-001 | KTR-001  |


  @positiveTest
  Scenario Outline: TCA-090 Search contract filter by vendor name in popup Cari kontrak
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User search contract filter by vendor name in popup Cari kontrak
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-139 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-091 Search contract filter by contract number in popup Cari kontrak
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User search contract filter by contract number in popup Cari kontrak
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-140 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-092 Search contract filter by Start date in popup Cari kontrak
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User search contract filter by start date in popup Cari kontrak
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-141 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-093 Search contract filter by end date in popup Cari kontrak
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User search contract filter by end date in popup Cari kontrak
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-142 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-094 Search contract filter by 'Start date - end date' in popup Cari kontrak
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User search contract filter by Start date - end date in popup Cari kontrak
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-143 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-095 Search contract using all filter in popup Cari kontrak
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User search contract using all filter in popup Cari kontrak
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-144 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @positiveTest
  Scenario Outline: TCA-096 Click icon x and cancel button in popup confirmation
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can click icon x and cancel button in popup confirmation
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-145 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-097 Re-create purchase order
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can re-create purchase order
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-146 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-098 Click PO Reference button in create purchase order page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can click PO Reference button in create purchase order page
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-147 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @negativeTest
  Scenario Outline: TCA-099 Click DO Reference button in create purchase order page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User cannot click DO Reference button in create purchase order page
    Examples:
      | TCID      | email             | password       | roles              |
      | TC-ID-148 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader |
      | TC-ID-149 | prc_staf@mail.com | Mti1234567890- | Procurement Staff  |



  @positiveTest
  Scenario Outline: TCA-100 Click PO Reference button in detail purchase order page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can click PO Reference button in detail purchase order page
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-150 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @positiveTest
  Scenario Outline: TCA-101 Click DO Reference button in detail purchase order page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can click DO Reference button in detail purchase order page
    Examples:
      | TCID      | email                        | password       | roles              |
      | TC-ID-151 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Procurement Leader |


  @positiveTest
  Scenario Outline: TCA-102 Click DO+ button in detail purchase order page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can click DO+ button in detail purchase order page
    Examples:
      | TCID      | email                        | password       | roles              |
      | TC-ID-152 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-103 Input PO number exceeds the maximum character length
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User cannot input PO number exceeds the maximum character length
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-153 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-104 Input vendor name and contract number less than 3 characters in popup Cari kontrak
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User input vendor name and contract number less than 3 characters in popup Cari kontrak
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-154 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-105 The leaders approve POs that are not made by their staff
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User cannot approve "<poNumber>" that are not made by their staff
    Examples:
      | TCID      | email                     | password       | roles              | poNumber        |
      | TC-ID-155 | prc_lead@mail.com         | Mti12345!@#$%  | Procurement Leader | PO002-INVSTAFF  |
      | TC-ID-156 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader   | PO-AUTOMATE-008 |


  @positiveTest
  Scenario Outline: TCA-106 Upload file attachments in formats other than PDF
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User cannot upload file attachments in formats other than PDF
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-157 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-107 Upload file attachments with a size more than 1 MB
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User cannot Upload file attachments with a size more than 1 MB
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-158 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-108 Select date in the PO Created Date and Expected date field before today's date
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    Then User can select a date in the PO Created Date field before today's date
    And User can select a date in the Expected date field before today's date
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-159 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-109 Leave the date blank in the Expected arrival date field
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User leave the date blank in the Expected arrival date field
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-160 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-110 Leave the Contract Number field blank on the Create Purchase Order page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User leave the Contract Number field blank on the Create Purchase Order page
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-161 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-111 Create PO with incomplete or invalid data in qty field
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    Then User leave the Qty field empty
    Then User input non-numeric characters into the Qty field
    And User input a value into the Qty field that is greater than the Qty Available
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-162 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |


  @positiveTest
  Scenario Outline: TCA-112 Click submit button without filter in popup Cari Contract
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User click submit button without filter in popup Cari Contract
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-163 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-113 Fill all Qty fields with value 0 in the new batch on the Create purchase order page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    Then User fill all qty in first batch
    And User Fill all Qty fields with value 0 in the new batch
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-164 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-114 Click PO Reference button (no PO has been created for the selected Contract number)
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User click PO Reference button - no PO has been created for the selected Contract number
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-165 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |

  @positiveTest
  Scenario Outline: TCA-115 Click the DO Reference button (no DO has been created for the selected PO number)
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User click the DO Reference button - no DO has been created for the selected PO number
    Examples:
      | TCID      | email                        | password       | roles            |
      | TC-ID-166 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Pengadaan |

  @positiveTest
  Scenario Outline: TCA-116 Reject approval purchase order without input Reason field
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User reject approval purchase order without input Reason field
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-167 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-117 Open Delivery Order page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can open Delivery Order page
    Examples:
      | TCID      | email                     | password       | roles             |
      | TC-ID-168 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader  |
      | TC-ID-169 | asset_budget@mail.com     | Mti1234567890- | Asset budget plan |


  @positiveTest
  Scenario Outline: TCA-118 Vendor open Delivery Order page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And Vendor "<roles>" can open Delivery Order page
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-170 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |
      | TC-ID-171 | vendor_testing@mail.com      | Mti1234567890- | Vendor Testing         |


  @positiveTest
  Scenario Outline: TCA-119 Open Delivery Order page - no data in list
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User open Delivery Order page - no data in list
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-172 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |


  @positiveTest
  Scenario Outline: TCA-120 Access Detail Delivery Order page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can access Detail Delivery Order page
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-173 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |


  @positiveTest
  Scenario Outline: TCA-121 Click button Create DO
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can click button Create DO
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-174 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |


  @positiveTest
  Scenario Outline: TCA-122 Click cancel in Create Delivery Order page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User click cancel in Create Delivery Order page
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-175 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @positiveTest
  Scenario Outline: TCA-123 Received delivery order
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can receive delivery order
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-176 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-124 Click cancel in popup confirmation Status DO On Delivery
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can click cancel in popup confirmation Status DO On Delivery
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-177 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  Scenario Outline: TCA-125 Click back button in Detail Delivery Order page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can click back button in Detail Delivery Order page
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-178 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |


  @positiveTest
  Scenario Outline: TCA-126 Check the type of product that can input received directly
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can check the type of product that can input received directly
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-179 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-127 SN scan validation is mandatory for products with a filled quantity
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User check SN scan validation is mandatory for products with a filled quantity
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-180 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |


  @positiveTest
  Scenario Outline: TCA-128 The system validates DO status to enable "Received Qty" input
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User check system validates DO status to enable Received Qty input
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-181 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-129 Validation for the QTY field on PO if the value displayed is 0
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User Validation for the QTY field on PO if the value displayed is 0
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-182 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-130 Product delivery qty 0
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User check Product delivery qty 0
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-183 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @positiveTest
  Scenario Outline: TCA-131 Input Delivery Qty, no Serial SN
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User check input Delivery Qty, no Serial SN
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-184 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @positiveTest
  Scenario Outline: TCA-132 Input delivery Qty, Barcode Available
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User check input delivery Qty, Barcode Available
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-185 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @positiveTest
  Scenario Outline: TCA-133 Input Delivery Qty, Serial number Available
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User check input Delivery Qty, Serial number Available
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-186 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @positiveTest
  Scenario Outline: TCA-134 click the Validate button, serial number available
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User check click the Validate button, serial number available
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-187 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-135 Click the Validate button, barcode available
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User click the Validate button, barcode available
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-188 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |


  @positiveTest
  Scenario Outline: TCA-136 Verify the received qty field in manual input, the condition is that it does not have SN and no barcode
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User verify the received qty field in manual input, the condition is that it does not have SN and no barcode
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-189 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @negativeTest
  Scenario Outline: TCA-137 Input Non-Number Characters in the Received Qty Field, does not have SN and BA barcode
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User input Non-Number Characters in the Received Qty Field, does not have SN and BA barcode
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-190 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-138 Input Received Qty > Delivery Qty, does not have SN and BA barcode
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User input Received Qty > Delivery Qty, does not have SN and BA barcode
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-191 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-139 Click Cancel in the DO Validation Modal
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User click Cancel in the DO Validation Modal
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-192 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-140 Click Save without any SN being scanned
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User click Save without any SN being scanned
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-193 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-141 DO Validation Process Without Scanning
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User check DO Validation Process Without Scanning
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-194 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |


  @positiveTest
  Scenario Outline: TCA-142 DO Validation Summary - Submit Validation Success
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User check DO Validation Summary - Submit Validation Success
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-195 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |


  @positiveTest
  Scenario Outline: TCA-143 DO SN Validation Summary - Submit Without Performing Any Validation
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User check DO SN Validation Summary - Submit Without Performing Any Validation
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-196 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |


  @positiveTest
  Scenario Outline: TCA-144 DO SN Validation Summary - Click Cancel on the Validation Summary Popup
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User check DO SN Validation Summary - Click Cancel on the Validation Summary Popup
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-197 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |


  @positiveTest
  Scenario Outline: TCA-145 DO SN Validate - Submit DO that has been previously submitted
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User check DO SN Validate - Submit DO that has been previously submitted
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-198 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-146 DO SN Validation Summary - Ensure the Information in the Validation Summary Popup is Accurate
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User check DO SN Validation Summary - Ensure the Information in the Validation Summary Popup is Accurate
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-199 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-147 Validation button validation summary to be enable
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User Validation button validation summary to be enable
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-200 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-148 Validate the List SN button to be enable
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User Validate the List SN button to be enable
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-201 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
      | TC-ID-202 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @positiveTest
  Scenario Outline: TCA-149 Validate button BA Reference selected by the user with some status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User validate button BA Reference selected by the user with "<status>" and "<doNumber>"
    Examples:
      | TCID      | email                        | password       | roles                          | status              | doNumber              |
      | TC-ID-203 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader               | Received            | DO-NOBARCODE-NOSN-2   |
      | TC-ID-204 | Invent.staff@mail.com        | Mti1234567890- | Inventory Staff                | Received            | DO-NOBARCODE-NOSN-2   |
      | TC-ID-205 | asset_budget@mail.com        | Mti1234567890- | Aset Budget and Planning       | Received            | DO-NOBARCODE-NOSN-2   |
      | TC-ID-206 | opetepro@gmail.com           | Mti1234567890- | Operational Technology Project | Received            | DO-NOBARCODE-NOSN-2   |
      | TC-ID-207 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan         | Received            | DO-TESTING-WEEKEND001 |
      | TC-ID-208 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader               | On Delivery         | DO-BATCH-01           |
      | TC-ID-209 | Invent.staff@mail.com        | Mti1234567890- | Inventory Staff                | On Delivery         | DO-BATCH-01           |
      | TC-ID-210 | asset_budget@mail.com        | Mti1234567890- | Aset Budget and Planning       | On Delivery         | DO-BATCH-01           |
      | TC-ID-211 | opetepro@gmail.com           | Mti1234567890- | Operational Technology Project | On Delivery         | DO-BATCH-01           |
      | TC-ID-212 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan         | On Delivery         | DO-UJICOBA            |
      | TC-ID-213 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader               | SN Validated        | DO-QA-REPRE-01        |
      | TC-ID-214 | Invent.staff@mail.com        | Mti1234567890- | Inventory Staff                | SN Validated        | DO-QA-REPRE-01        |
      | TC-ID-215 | asset_budget@mail.com        | Mti1234567890- | Aset Budget and Planning       | SN Validated        | DO-QA-REPRE-01        |
      | TC-ID-216 | opetepro@gmail.com           | Mti1234567890- | Operational Technology Project | SN Validated        | DO-QA-REPRE-01        |
      | TC-ID-217 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan         | SN Validated        | DO-SIM-SAM-002        |
      | TC-ID-218 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader               | Condition Validated | DO-TESTING-06         |
      | TC-ID-219 | Invent.staff@mail.com        | Mti1234567890- | Inventory Staff                | Condition Validated | DO-TESTING-06         |
      | TC-ID-220 | asset_budget@mail.com        | Mti1234567890- | Aset Budget and Planning       | Condition Validated | DO-TESTING-06         |
      | TC-ID-221 | opetepro@gmail.com           | Mti1234567890- | Operational Technology Project | Condition Validated | DO-TESTING-06         |
      | TC-ID-222 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan         | Condition Validated | DO-GABUNGAN-SN-005    |

  @positiveTest
  Scenario Outline: TCA-150 Validation button validation summary to be enable
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User validation button validation summary to be enable
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-223 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-151 Validation view if DO Status = SN Validated
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User validation view if DO Status = SN Validated
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-224 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-152 Click the validation summary button if there is a product that is different from the delivery one
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User click the validation summary button if there is a product that is different from the delivery one
    Examples:
      | TCID      | email                        | password       | roles            |
      | TC-ID-225 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-153 Validation of the DO created field displayed and DO Status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User validation of the DO created field displayed and DO Status
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-226 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
      | TC-ID-227 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @positiveTest
  Scenario Outline: TCA-154 Validation of the DO category table column field that appears when opened by MTI and non-MTI users
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User validation of the DO category table column field that appears when opened by "<roles>" users
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-228 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
      | TC-ID-229 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @positiveTest
  Scenario Outline: TCA-155 Validation of remaining fulfillment column is automatically filled
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User validation of remaining fulfillment column is automatically filled
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-230 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
      | TC-ID-231 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @positiveTest
  Scenario Outline: TCA-156 Verify upload SN (serial number)
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User verify upload SN from "<poNumber>"
    Examples:
      | TCID      | email                        | password       | roles                  | poNumber        |
      | TC-ID-232 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan | PO-SENIN-SN-001 |
      | TC-ID-233 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan | PO-KHUSUS-05    |

  @positiveTest
  Scenario Outline: TCA-157 Validate confirm button enabled
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can validate confirm button enabled
    Then User click confirm button
    And User click cancel button in create DO page
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-234 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |


  @positiveTest
  Scenario Outline: TCA-158 Validation of the 'DO status' field that is displayed when a delivery order is submitted with the received button
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User validation of the DO status field that is displayed when a delivery order is submitted with the received button
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-235 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @positiveTest
  Scenario Outline: TCA-159 Validation field 'DO status' that is displayed when the Delivery order has been validated does not have SN
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User validation field DO status that is displayed when the Delivery order has been validated does not have SN
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-236 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @positiveTest
  Scenario Outline: TCA-160  Click download button without filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can click download button without filter
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-237 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |


  @positiveTest @FilterByDOStatus
  Scenario Outline: TCA-161 Filter PO by DO status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User filter DO by DO status "<doStatus>"
    Examples:
      | TCID      | email                     | password       | roles                          | doStatus            |
      | TC-ID-238 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               | On Delivery         |
      | TC-ID-239 | asset_budget@mail.com     | Mti1234567890- | Aset Budget and Planning       | Received            |
      | TC-ID-240 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project | SN Validated        |
      | TC-ID-241 | Invent.staff@mail.com     | Mti1234567890- | Inventory Staff                | Condition Validated |


  @positiveTest @FilterByVendorName
  Scenario Outline: TCA-162 Filter PO by Vendor Name
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User filter DO by Vendor Name
    Examples:
      | TCID      | email                     | password       | roles                          |
      | TC-ID-242 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
      | TC-ID-243 | asset_budget@mail.com     | Mti1234567890- | Aset Budget and Planning       |
      | TC-ID-244 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @positiveTest
  Scenario Outline: TCA-163 Validation Vendor name filter not showing on DO page for role Vendor
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User validation Vendor name filter not showing on DO page for role Vendor
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-245 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @positiveTest
  Scenario Outline: TCA-164 Search DO using all filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can search DO using all filter
    Examples:
      | TCID      | email                     | password       | roles                          |
      | TC-ID-246 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
      | TC-ID-247 | asset_budget@mail.com     | Mti1234567890- | Aset Budget and Planning       |
      | TC-ID-248 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @positiveTest
  Scenario Outline: TCA-165 Search DO by DO Number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can Search DO by DO Number
    Examples:
      | TCID      | email                        | password       | roles                          |
      | TC-ID-249 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader               |
      | TC-ID-250 | asset_budget@mail.com        | Mti1234567890- | Aset Budget and Planning       |
      | TC-ID-251 | opetepro@gmail.com           | Mti1234567890- | Operational Technology Project |
      | TC-ID-252 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan         |

  @positiveTest
  Scenario Outline: TCA-166 Search DO by PO Number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can Search DO by PO Number
    Examples:
      | TCID      | email                        | password       | roles                          |
      | TC-ID-253 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader               |
      | TC-ID-254 | asset_budget@mail.com        | Mti1234567890- | Aset Budget and Planning       |
      | TC-ID-255 | opetepro@gmail.com           | Mti1234567890- | Operational Technology Project |
      | TC-ID-256 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan         |


  @positiveTest
  Scenario Outline: TCA-167 Search DO by DO Number with a minimum input of 3 characters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can search DO by DO Number with a minimum input of 3 characters
    Examples:
      | TCID      | email                        | password       | roles                          |
      | TC-ID-257 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader               |
      | TC-ID-258 | asset_budget@mail.com        | Mti1234567890- | Aset Budget and Planning       |
      | TC-ID-259 | opetepro@gmail.com           | Mti1234567890- | Operational Technology Project |
      | TC-ID-260 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan         |

  @positiveTest
  Scenario Outline: TCA-168 Search DO by PO Number with a minimum input of 3 characters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can search DO by PO Number with a minimum input of 3 characters
    Examples:
      | TCID      | email                        | password       | roles                          |
      | TC-ID-261 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader               |
      | TC-ID-262 | asset_budget@mail.com        | Mti1234567890- | Aset Budget and Planning       |
      | TC-ID-263 | opetepro@gmail.com           | Mti1234567890- | Operational Technology Project |
      | TC-ID-264 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan         |

  @positiveTest
  Scenario Outline: TCA-169 Filter DO by Created Date
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can filter DO by Created Date
    Examples:
      | TCID      | email                        | password       | roles                          |
      | TC-ID-265 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader               |
      | TC-ID-266 | asset_budget@mail.com        | Mti1234567890- | Aset Budget and Planning       |
      | TC-ID-267 | opetepro@gmail.com           | Mti1234567890- | Operational Technology Project |
      | TC-ID-268 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan         |

  @positiveTest
  Scenario Outline: TCA-170 Filter by DO number and PO number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can filter by DO number and PO number
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-269 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-171 Filter by DO number, PO number and Vendor name
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can filter by DO number, PO number and Vendor name
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-270 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |


  @positiveTest
  Scenario Outline: TCA-172 Filter by DO status and DO Created Date
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can filter by DO status and DO Created Date
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-271 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-173 Click button search without filter in DO Page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can click button search without filter in DO Page
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-272 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-174 System display 'No Result' information when there is no dropout data
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can check No Result displayed information when there is no dropout data
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-273 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-175 Click Download button with DO status data filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can click Download button with DO status data "<doStatus>" filter
    Examples:
      | TCID      | email                     | password       | roles                          | doStatus            |
      | TC-ID-274 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               | On Delivery         |
      | TC-ID-275 | asset_budget@mail.com     | Mti1234567890- | Aset Budget and Planning       | Received            |
      | TC-ID-276 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project | SN Validated        |
      | TC-ID-277 | Invent.staff@mail.com     | Mti1234567890- | Inventory Staff                | Condition Validated |

  @positiveTest
  Scenario Outline: TCA-176 Click Download button with Vendor Name data filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can click Download button with Vendor Name data filter
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-278 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-177 Click Download button with input filter DO Number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can click Download button with input filter DO Number
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-279 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-178 Click Download button with input filter PO Number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can click Download button with input filter PO Number
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-280 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |


  @positiveTest
  Scenario Outline: TCA-179 Click Download button with filter by created date
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can click Download button with filter by created date
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-281 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-180 Check DO data per page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    Then User can view data DO per page
    Then User click the next page button
    And User click the previous page button
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-282 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-181 Validate Delivery Realization Data section has not created DO - PO page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User can validate Delivery Realization Data section has not created DO in PO page
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-283 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-182 Validate Delivery Realization data section already exists DO data - DO page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can validate Delivery Realization data section already exists DO data in DO page
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-284 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-183 Check Validation summary button with SN Validated status in Detail DO Page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can check Validation summary button with SN Validated status in Detail DO Page
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-285 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-184 Check Validation summary button with Conditional Validated status in Detail DO Page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can check Validation summary button with Conditional Validated status in Detail DO Page
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-286 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-185 Check Order of Data displayed
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User can check order of Data displayed
    Examples:
      | TCID      | email                        | password       | roles                          |
      | TC-ID-287 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader               |
      | TC-ID-288 | asset_budget@mail.com        | Mti1234567890- | Aset Budget and Planning       |
      | TC-ID-289 | opetepro@gmail.com           | Mti1234567890- | Operational Technology Project |
      | TC-ID-290 | Invent.staff@mail.com        | Mti1234567890- | Inventory Staff                |
      | TC-ID-291 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan         |

  @negativeTest
  Scenario Outline: TCA-186 Cannot create a DO using an account other than Vendor Admin Pengadaan
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User cannot create a DO using an account other than Vendor Admin Pengadaan
    Examples:
      | TCID      | email                     | password       | roles                          |
      | TC-ID-292 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
      | TC-ID-293 | asset_budget@mail.com     | Mti1234567890- | Aset Budget and Planning       |
      | TC-ID-294 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |
      | TC-ID-295 | Invent.staff@mail.com     | Mti1234567890- | Inventory Staff                |

  @negativeTest
  Scenario Outline: TCA-187 Create a Delivery Order transaction by clicking the cancel button
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User create a Delivery Order transaction by clicking the cancel button
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-296 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @negativeTest
  Scenario Outline: TCA-188 Create Delivery order leave blank field DO Number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User cannot create Delivery order leave blank field DO Number
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-297 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @negativeTest
  Scenario Outline: TCA-189 Create Delivery order - input DO Number and Catatan with maximum number of characters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    Then User can create Delivery order - input DO Number with maximum number of characters
    And User input catatan with maximum quantity
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-298 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @negativeTest
  Scenario Outline: TCA-190 Create Delivery order inputting catatan with html characters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User cannot create Delivery order inputting catatan with html characters
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-299 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @negativeTest
  Scenario Outline: TCA-191 Section Delivery Batch - Leave the SN field blank and upload SN with size more than 1MB
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    Then User leave the SN upload field blank
    And User upload serial number with size more than 1MB
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-300 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |


  @negativeTest
  Scenario Outline: TCA-192 Input invalid data in the SN field in Create DO Page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    Then User upload serial number in Pdf format
    Then User upload serial number in Jpg or png format
    Then User upload serial number with zip or rar format
    # And User upload Serial Number with Duplicate Data
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-301 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @negativeTest
  Scenario Outline: TCA-193 Input invalid data in the SN field in Create DO Page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    Then User upload more serial numbers that are required in the PO
    And User upload Serial Number with duplicate SIM Telephone number or Dial number
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-302 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @negativeTest
  Scenario Outline: TCA-194 Filter data without click the search button
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User Filter data without click the search button
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-303 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |
      | TC-ID-304 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |

  @negativeTest
  Scenario Outline: TCA-195 Check the previous and next page button is inactive
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    Then User check the previous page button is inactive
    And User check the next page button is inactive
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-305 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |
      | TC-ID-306 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |

  @negativeTest
  Scenario Outline: TCA-196 Input delivery qty with invalid data
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    Then User input delivery qty field with string format
    Then User input the delivery qty field with the maximum number format
    And User input delivery qty field with special characters
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-307 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @negativeTest
  Scenario Outline: TCA-197 Search Unregistered vendor names
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User search Unregistered vendor names
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-308 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @negativeTest
  Scenario Outline: TCA-198 Search for unregistered PO numbers
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User search for unregistered PO numbers
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-309 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |
      | TC-ID-310 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |


  @negativeTest
  Scenario Outline: TCA-199 search for unregistered DO numbers
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User search for unregistered DO numbers
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-311 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |
      | TC-ID-312 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |


  @negativeTest
  Scenario Outline: TCA-200 Filter unregistered date
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User filter unregistered date
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-313 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |
      | TC-ID-314 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |


  @positiveTest
  Scenario Outline: TCA-201 Check Validation summary button with Received status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User check Validation summary button with Received status
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-315 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-202 Check Validation summary button with status On delivery
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User check Validation summary button with status On delivery
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-316 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-203 Check List SN button with On delivery status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User check List SN button with On delivery status
    Examples:
      | TCID      | email                        | password       | roles                          |
      | TC-ID-317 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader               |
      | TC-ID-318 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan         |
      | TC-ID-319 | asset_budget@mail.com        | Mti1234567890- | Aset Budget and Planning       |
      | TC-ID-320 | opetepro@gmail.com           | Mti1234567890- | Operational Technology Project |


  @positiveTest
  Scenario Outline: TCA-204 Check the List SN button with Received status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User check the List SN button with Received status
    Examples:
      | TCID      | email                      | password       | roles                          |
      | TC-ID-321 | inventoryleader@gmail.com  | Mti1234567890- | Inventory Leader               |
      | TC-ID-322 | pengadaan_cashlez@mail.com | Mti1234567890- | Vendor Admin Pengadaan         |
      | TC-ID-324 | asset_budget@mail.com      | Mti1234567890- | Aset Budget and Planning       |
      | TC-ID-325 | opetepro@gmail.com         | Mti1234567890- | Operational Technology Project |


  @positiveTest
  Scenario Outline: TCA-205 Search filter with input of at least 3 characters in the vendor name field
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the Delivery Order submenu
    And User search filter with input of at least 3 characters in the vendor name field
    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-326 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest
  Scenario Outline: TCA-206 Input Delivery Qty, with condition serial SN Existing
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User Input Delivery Qty, with condition serial SN Existing
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-327 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @positiveTest
  Scenario Outline: TCA-207 verify submit button if delivery qty field input value 0 (type not SN)
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User verify submit button if delivery qty field input value 0, type not SN
    Examples:
      | TCID      | email                      | password       | roles                  |
      | TC-ID-328 | pengadaan_cashlez@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @positiveTest
  Scenario Outline: TCA-208 Verify submit button remains disabled when delivery qty=0 for only 1 product (type SN or not SN)
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User verify submit button remains disabled when delivery qty=0 for only 1 product type SN or not SN
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-329 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

  @positiveTest
  Scenario Outline: TCA-209 verify the submit button to enable in create DO page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the purchase order submenu
    And User verify the submit button to enable in create DO page
    Examples:
      | TCID      | email                        | password       | roles                  |
      | TC-ID-330 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

# @positiveTest
# Scenario Outline: TCA-210 Validate received qty field for SIM and SAM DO product types with received status
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Delivery Order submenu
#   And User Validate received qty field for SIM and SAM DO product types with received status
#   Examples:
#     | TCID      | email                 | password       | roles           |
#     | TC-ID-331 | Invent.staff@mail.com | Mti1234567890- | Inventory Staff |

# @positiveTest
# Scenario Outline: TCA-211 Validate received qty field for SIM and SAM DO product types with on delivery status
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Delivery Order submenu
#   And User validate received qty field for SIM and SAM DO product types with on delivery status
#   Examples:
#     | TCID      | email                 | password       | roles           |
#     | TC-ID-332 | Invent.staff@mail.com | Mti1234567890- | Inventory Staff |

# @positiveTest
# Scenario Outline: TCA-212 Validate delivery qty field for SIM type product
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the purchase order submenu
#   And User validate delivery qty field for SIM and SAM type product
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-333 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

# @negativeTest
# Scenario Outline: TCA-213 Upload SN with duplicates exceeding 1 product with the same data
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the purchase order submenu
#   And User upload SN with duplicates exceeding 1 product with the same data
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-334 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

# @negativeTest
# Scenario Outline: TCA-214 Input DO number with duplicate data
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the purchase order submenu
#   And User input DO number with duplicate data
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-335 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |


# @positiveTest
# Scenario Outline: TCA-215 Validate the submit button to disable at least 1 product that is filled with delivery qty
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the purchase order submenu
#   And User validate the submit button to disable at least 1 product that is filled with delivery qty
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-336 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

# @positiveTest
# Scenario Outline: TCA-216 Verify DO parent field and BA Number appear on DO page
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User verify DO parent field and BA Number appear on DO page
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-337 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |


# -- BATAS RUN --

# @positiveTest
# Scenario Outline: TCA-217 Opens the Preparation page with condition there is data preparation
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User Opens the Preparation page with condition there is Data Preparation
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-338 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |


# @positiveTest
# Scenario Outline: TCA-218 Opens the Preparation page with condition there is no data preparation
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User Opens the Preparation page with condition there is no data preparation
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-339 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |


# @positiveTest
# Scenario Outline: TCA-219 Click the eye icon in Data Preparation
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User click the eye icon in Data Preparation
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-340 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-220 Verify the dropdown value that appears in DO Status
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User verify the dropdown value that appears in DO Status
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-341 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-221 Verify filter input DO number with first 3 characters
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User verify filter input DO number with first 3 characters
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-342 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-222 Check sequence data in list Preparation
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User check sequence data in list Preparation
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-343 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-223 Check file format type when clicking download
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User check file format type when clicking download
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-344 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-224 Filter DO by DO Status
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User filter DO by DO Status "<doStatus>"
#   Examples:
#     | TCID      | email                     | password       | roles            | doStatus            |
#     | TC-ID-345 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | SN Validated        |
#     | TC-ID-345 | Invent.staff@mail.com     | Mti1234567890- | Inventory Staff  | Condition Validated |

# @positiveTest
# Scenario Outline: TCA-225 Search DO number
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User search DO number
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-346 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-226 Click Search button without filter
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User click Search button without filter
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-347 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-227 click Download button without data filter
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User click download button without data filter
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-348 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-228 Click Download button with DO status filter
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User click Download button with DO status filter "<doStatus>"
#   Examples:
#     | TCID      | email                     | password       | roles            | doStatus            |
#     | TC-ID-349 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | SN Validated        |
#     | TC-ID-350 | Invent.staff@mail.com     | Mti1234567890- | Inventory Staff  | Condition Validated |

# @positiveTest
# Scenario Outline: TCA-229 Click Download button with input filter DO Number
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User click Download button with input filter DO Number
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-351 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @negativeTest
# Scenario Outline: TCA-230 Verify filter input DO number with < 3 characters
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User verify filter input DO number with < 3 characters
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-352 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @negativeTest
# Scenario Outline: TCA-231 Verify DO Number filter input with unregistered data
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User verify DO Number filter input with unregistered data
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-353 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @negativeTest
# Scenario Outline: TCA-232 Verify input filter DO number with 3 words special characters
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User verify input filter DO number with 3 words special characters
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-354 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @negativeTest
# Scenario Outline: TCA-233 Input filters DO Number and DO Status without clicking search
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User input filters DO Number and DO Status without clicking search
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-355 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @negativeTest
# Scenario Outline: TCA-234 Input filters DO Number and DO Status by clicking enter
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User input filters DO Number and DO Status by clicking enter
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-356 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @negativeTest
# Scenario Outline: TCA-235 Filter input DO number with 3 characters with space
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User filter input DO number with 3 characters with space
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-357 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-236 Validation Summary button displays the validation summary
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User check validation Summary button displays the validation summary
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-358 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-237 The List SN button displays a list of serial numbers
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User check The List SN button displays a list of serial numbers
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-359 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @negativeTest
# Scenario Outline: TCA-238 Click Validation Summary while the previous popup is still closed
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User click Validation Summary while the previous popup is still closed
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-360 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-239 BA Reference button displays the Berita Acara reference
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User check BA Reference button displays the Berita Acara reference
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-361 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @negativeTest
# Scenario Outline: TCA-240 Click the BA Reference button on DO that do not have a BA
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User click the BA Reference button on DO that do not have a BA
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-362 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-241 PO Reference button opens the related PO page
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User check PO Reference button opens the related PO page
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-363 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-242 DO Reference button opens all related DO
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User check DO Reference button opens all related DO
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-364 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-243 Validate button does not appear if SN Matched Qty=0
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User check validate button does not appear if SN Matched Qty=0
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-365 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-244 Delivery Realization button is displayed and active
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User check Delivery Realization button is displayed and active
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-366 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-245 Preparation History initial view without any data
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User check Preparation History initial view without any data
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-367 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-246 Activity History records the Submit Preparation action
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User check Activity History records the Submit Preparation action
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-368 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-247 Click the Submit button before validation is performed
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User click the Submit button before validation is performed
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-369 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @negativeTest
# Scenario Outline: TCA-248 User click Submit button then Refresh the page
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User click submit button then Refresh the page
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-370 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-249 Open Berita Acara menu with Inventory Role
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User open Berita Acara menu with Inventory Role
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-371 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-250 Open Berita Acara menu with Vendor Role
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User open Berita Acara menu with Vendor Role
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-372 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

# @positiveTest
# Scenario Outline: TCA-251 Create DO+ button in Berita Acara page is visible
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User "<roles>" check Create DO+ button in Berita Acara page is visible
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-373 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-374 | Invent.staff@mail.com        | Mti1234567890- | Inventory Staff        |
#     | TC-ID-375 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

# @positiveTest
# Scenario Outline: TCA-252 Verify filter BA Type
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User verify filter BA Type "<baType>"
#   Examples:
#     | TCID      | email                        | password       | roles                  | baType    |
#     | TC-ID-376 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       | BAST      |
#     | TC-ID-377 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan | BA Return |


# @positiveTest
# Scenario Outline: TCA-253 Verification of DO Number input
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User verification of DO Number input
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-378 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-379 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |


# @positiveTest
# Scenario Outline: TCA-254 BA Number input verification
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User verification input BA Number
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-380 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-381 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |


# @positiveTest
# Scenario Outline: TCA-255 Row per Page Berita Acara Page less than 50 and more than 50
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   Then User check Row per Page - Berita Acara Page less than equal 50
#   And User check Row per Page - Berita Acara Page more than 50
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-382 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-383 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |


# @positiveTest
# Scenario Outline: TCA-256 Click Pagination in Berita Acara Page
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User click Pagination in Berita Acara Page
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-384 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-385 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |


# @negativeTest
# Scenario Outline: TCA-257 Filter or Search in Berita Acara Page less than 3 characters
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User check Filter or Search in Berita Acara Page < 3 characters
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-386 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-387 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |


# @negativeTest
# Scenario Outline: TCA-258 DO Number Verification in Berita Acara Page - BA does not match the format
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User verification DO Number in Berita Acara Page
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-388 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-389 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |


# @negativeTest
# Scenario Outline: TCA-259 BA Number Verification in Berita Acara Page - BA does not match the format
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User verification BA Number in Berita Acara Page - BA does not match the format
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-390 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-391 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |


# @positiveTest
# Scenario Outline: TCA-260 Click the "Download" button in Berita Acara page after filter DO Number
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User check Click the Download button in Berita Acara page after filter DO Number
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-392 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-393 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

# @positiveTest
# Scenario Outline: TCA-261 Click the "Download" button in Berita Acara page after filter BA Number
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User check Click the Download button in Berita Acara page after filter BA Number
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-394 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-395 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

# @positiveTest
# Scenario Outline: TCA-262 Preparation History displays entries after preparation validation is performed
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User check Preparation History displays entries after preparation validation is performed
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-396 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @negativeTest
# Scenario Outline: TCA-263 Prepared Qty auto-filled without validation
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User check Prepared Qty auto-filled without validation
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-397 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-264 Validate button appears as per SN Matched Qty condition
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   And User validate button appears as per SN Matched Qty condition
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-398 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @negativeTest  @positiveTest
# Scenario Outline: TCA-265 Validate button does not appear if Serial Number is missing
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Preparation submenu
#   Then User validate button does not appear if Serial Number is missing
#   And User validate button does not appear if SN is completely preprepared
#   Examples:
#     | TCID      | email                     | password       | roles            |
#     | TC-ID-399 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

# @positiveTest
# Scenario Outline: TCA-266 SN Validation Berita Acara - BAST
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User check SN Validation Berita Acara - BAST
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-400 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-401 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

# @positiveTest
# Scenario Outline: TCA-267 SN Validation Berita Acara - BA Return
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User check SN Validation Berita Acara - BA Return
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-402 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-403 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

# @positiveTest
# Scenario Outline: TCA-268 Condition Validation Berita Acara - BA Return
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User check Condition Validation Berita Acara - BA Return
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-404 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-405 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

# @positiveTest
# Scenario Outline: TCA-269 Filter or Search - Berita Acara Page
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User Filter or Search - Berita Acara Page
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-406 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-407 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

# @positiveTest
# Scenario Outline: TCA-270 Click the "View" eye icon - BAST when there is just 1 product
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User Click the View eye icon - BAST when there is just 1 product
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-408 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-409 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |

# @positiveTest
# Scenario Outline: TCA-271 Click the "View" eye icon - BAST when there is more than 1 product
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   Then User select the Berita Acara menu
#   And User Click the View eye icon - BAST when there is more than 1 product
#   Examples:
#     | TCID      | email                        | password       | roles                  |
#     | TC-ID-410 | inventoryleader@gmail.com    | Mti1234567890- | Inventory Leader       |
#     | TC-ID-411 | vendor_pengadaan_qa@mail.com | Mti1234567890- | Vendor Admin Pengadaan |