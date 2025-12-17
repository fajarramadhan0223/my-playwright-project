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
  Scenario: TCA-002 User "<user>" cant to create a contract but can see contract list 
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    And User cant creates a contract because the button is disable
    Examples:
      | TCID      | user        | email             | password      | 
      | TC-ID-003 | prc leader  | prc_lead@mail.com | Mti12345!@#$% |
      | TC-ID-004 | inv leader  | inventoryleaderoct@gmail.com | Mti1234567890- |
      | TC-ID-005 | abp staff & leader  | asset_budget@mail.com | Mti1234567890- |
      | TC-ID-006 | ops tech project  | opetepro@gmail.com | Mti1234567890- | 
  
  @postiveTest @negativeTest @filterByVendor
  Scenario: TCA-003 User wants to filter contract by contract status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to filter by Contract status "<suggestions>"
    And User verify data list table Contract status "<suggestions>"
    Examples:
      | TCID      | email             | password       | roles              | suggestions |
      | TC-ID-007 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Active      |
      | TC-ID-008 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Inactive    |
      | TC-ID-009 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | All         |

  @postiveTest @negativeTest @filterByVendor
  Scenario: TCA-004 User wants to filter contract by Approval status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to filter by Approval status "<suggestions>"
    And User verify data list table Approval status "<suggestions>"
    Examples:
      | TCID      | email             | password       | roles              | suggestions       |
      | TC-ID-010 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Waiting Approval  |
      | TC-ID-011 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Approved          |
      | TC-ID-012 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Rejected          |
      | TC-ID-013 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | All               |
  
  @postiveTest @filterBasedOnContract
  Scenario: TCA-005 User wants to search for a contract by "<status>" vendor name
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to search for a contract "<vendor name>" by vendor name
    And User verify data list table vendor name "<vendor name>" for case "<status>"
    Examples:
      | TCID      | email             | password       | roles             | vendor name      | status  |
      | TC-ID-014 | prc_staf@mail.com | Mti1234567890- | Procurement Staff | cashlez Pengadaan | valid |
      | TC-ID-015 | prc_staf@mail.com | Mti1234567890- | Procurement Staff | cashlez Pengadaan not found | invalid |
  
  @postiveTest @filterBasedOnContract
  Scenario: TCA-006 User wants to search for a contract by "<status>" contract number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to search for a contract "<contract>" by contract number
    And User verify data list table contract number "<contract>" for case "<status>"
    Examples:
      | TCID      | email             | password       | roles             | contract      | status  |
      | TC-ID-016 | prc_staf@mail.com | Mti1234567890- | Procurement Staff | automation-01 | valid contract number|
      | TC-ID-017 | prc_staf@mail.com | Mti1234567890- | Procurement Staff | automation-01 | valid addendum number|
      | TC-ID-018 | prc_staf@mail.com | Mti1234567890- | Procurement Staff | 12312312321399900 | invalid contract number|
  
  @postiveTest @filterBasedOnDateRange
  Scenario: TCA-007 User wants to search for a contract by date range filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User want to search for a contract by date range filter start date "<startDate>" and end date "<endDate>"
    Examples:
      | TCID     | email             | password      | roles              |startDate        | endDate           | 
      | TC-ID-019 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |November 4, 2025 | November 30, 2025 |

  @postiveTest @downloadListNoFilters
  Scenario: TCA-008 User wants to download the contract list without any filters applied
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to download contract list
    Examples:
      | TCID      | email             | password       | roles             |
      | TC-ID-020 | prc_staf@mail.com | Mti1234567890- | Procurement Staff |

  @postiveTest @downloadListContractStatusFilter
  Scenario: TCA-009 User wants to download the contract list with "<suggestions>" filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to filter by Contract status "<suggestions>"
    And User wants to download contract list
    Examples:
      | TCID      | email             | password       | roles              | suggestions |
      | TC-ID-021 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Active      |
      | TC-ID-022 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Inactive    |
      | TC-ID-023 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | All         |

  @postiveTest @downloadListApprovalStatusFilter
  Scenario: TCA-010 User wants to download contracts with "<suggestions>" status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to filter by Approval status "<suggestions>"
    And User wants to download contract list
    Examples:
      | TCID      | email             | password       | roles              | suggestions       |
      | TC-ID-024 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Waiting Approval  |
      | TC-ID-025 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Approved          |
      | TC-ID-026 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | Rejected          |
      | TC-ID-027 | prc_lead@mail.com | Mti12345!@#$%  | Procurement Leader | All               |
  
  @postiveTest @downloadListSearchByVendor
  Scenario: TCA-011 User wants to download contract by vendor name "<vendor name>"
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to search for a contract "<vendor name>" by vendor name
    And User wants to download contract list
    Examples:
      | TCID      | email             | password       | roles             | vendor name      | status  |
      | TC-ID-028 | prc_staf@mail.com | Mti1234567890- | Procurement Staff | cashlez Pengadaan | valid |
      | TC-ID-029 | prc_staf@mail.com | Mti1234567890- | Procurement Staff | cashlez Pengadaan not found | invalid |
  
  @postiveTest @filterBasedOnContractNumber
  Scenario: TCA-012 User wants to download the contract based on the contract number "<contract>"
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to search for a contract "<contract>" by contract number
    And User wants to download contract list
    Examples:
      | TCID      | email             | password       | roles             | contract      | status  |
      | TC-ID-030 | prc_staf@mail.com | Mti1234567890- | Procurement Staff | automation-01 | valid contract number|
      | TC-ID-031 | prc_staf@mail.com | Mti1234567890- | Procurement Staff | automation-01 | valid addendum number|
      | TC-ID-032 | prc_staf@mail.com | Mti1234567890- | Procurement Staff | 12312312321399900 | invalid contract number|

  @postiveTest @filterBasedOnDateRange
  Scenario: TCA-013 User downloads contract by date range filter
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User want to search for a contract by date range filter start date "<startDate>" and end date "<endDate>"
    And User wants to download contract list
    Examples:
      | TCID     | email             | password      | roles              |startDate        | endDate           | 
      | TC-ID-033 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |November 4, 2025 | November 30, 2025 |

  @postiveTest @pagination
  Scenario: TCA-014 User wants to navigate between pages
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User enters the contract submenu
    And User wants to navigate between pages 
    Examples:
      | TCID      | email             | password       | roles             | 
      | TC-ID-034 | prc_staf@mail.com | Mti1234567890- | Procurement Staff | 

  @postiveTest @verifiyPagination
  Scenario Outline: TCA-037 Verify forward and backward button pagination
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User select the contract submenu
    Then User Click first page and last page in pagination
    Examples:
      | TCID      | email             | password      | roles              |
      | TC-ID-050 | prc_lead@mail.com | Mti12345!@#$% | Procurement Leader |





