@modul1
Feature: Module 1 IMS Project Yokke

  @postiveTest @accessPage
  Scenario: TCA-01 Accessing data product page after login
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    Examples:
      | TCID       | email                     | password       | roles                          |
      | TC-ID-0001 | invent.staff@mail.com     | Mti1234567890- | Inventory Staff                |
      | TC-ID-0002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
      | TC-ID-0003 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @createdProduct
  Scenario: TCA-02 User wants to create a new product
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User move to created product page
    Examples:
      | TCID       | email                     | password       | roles            |
      | TC-ID-0004 | invent.staff@mail.com     | Mti1234567890- | Inventory Staff  |
      | TC-ID-0005 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @postiveTest @filterProductType
  Scenario: TCA-03 User wants to filter data by product type
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters product "<filter>" type
    Examples:
      | TCID       | email                     | password       | roles                          | filter   |
      | TC-ID-0006 | invent.staff@mail.com     | Mti1234567890- | Inventory Staff                | EDC      |
      | TC-ID-0007 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               | Dongle   |
      | TC-ID-0008 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project | SIM Card |

  @postiveTest @filterCategoryProduct
  Scenario: TCA-04 User wants to filter data by product category
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters category product "<filter>"
    Examples:
      | TCID       | email                     | password       | roles            | filter       |
      | TC-ID-0009 | invent.staff@mail.com     | Mti1234567890- | Inventory Staff  | Kabel EDC    |
      | TC-ID-0010 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | setop kontak |

  @postiveTest @filterSN
  Scenario: TCA-05 User wants to filter data by serial number
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters serial number "<filter>"
    Examples:
      | TCID       | email                     | password       | roles            | filter    |
      | TC-ID-0011 | invent.staff@mail.com     | Mti1234567890- | Inventory Staff  | Ada       |
      | TC-ID-0012 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Tidak Ada |

  @postiveTest @filterBarcode
  Scenario: TCA-06 User wants to filter data by barcode
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters barcode "<filter>"
    Examples:
      | TCID       | email                     | password       | roles            | filter    |
      | TC-ID-0013 | invent.staff@mail.com     | Mti1234567890- | Inventory Staff  | Ada       |
      | TC-ID-0014 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Tidak Ada |

  @postiveTest @filterStatus
  Scenario: TCA-07 User wants to filter data by status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters status "<filter>"
    Examples:
      | TCID       | email                     | password       | roles            | filter   |
      | TC-ID-0015 | invent.staff@mail.com     | Mti1234567890- | Inventory Staff  | Active   |
      | TC-ID-0016 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Inactive |

  @postiveTest @filterApproval
  Scenario: TCA-08 User wants to filter data by approval
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters approval "<filter>"
    Examples:
      | TCID       | email                     | password       | roles                          | filter           |
      | TC-ID-0017 | invent.staff@mail.com     | Mti1234567890- | Inventory Staff                | Waiting Approval |
      | TC-ID-0018 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               | Approved         |
      | TC-ID-0019 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project | Rejected         |

  @postiveTest @filterBySearchField
  Scenario: TCA-09 User wants to filter data according to the value in the search field
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filter by search field "<product>"
    Examples:
      | TCID       | email                     | password       | roles                          | product     |
      | TC-ID-0020 | invent.staff@mail.com     | Mti1234567890- | Inventory Staff                | Yokke Epson |
      | TC-ID-0021 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               | Lorem Ipsum |
      | TC-ID-0022 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project | Sticker 1   |

  @postiveTest @negative @checkSuggestion
  Scenario: TCA-10 User wants to select a suggestion from the search field
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User check suggestion search dropdown "<suggestion>"
    Examples:
      | TCID       | email                     | password       | roles                          | suggestion |
      | TC-ID-0022 | invent.staff@mail.com     | Mti1234567890- | Inventory Staff                | Yok        |
      | TC-ID-0023 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               | EDC        |
      | TC-ID-0024 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project | Ne         |

  @negativeTest @filterBySearchField @screenshoot
  Scenario: TCA-11 sUser wants to filter data according to the value in the search field but with no value
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filter search field without select filter
    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0025 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @negativeTest @filterBySearchField @screenshoot
  Scenario: TCA-12 User wants to filter search field data but with invalid data
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filter search field with invalid data "<product>"
    Examples:
      | TCID       | email                 | password       | roles           | product     |
      | TC-ID-0026 | invent.staff@mail.com | Mti1234567890- | Inventory Staff | Lorem Ipsum |

  @negativeTest @checkSuggestion
  Scenario: TCA-10 Check search suggestions on data product page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User check show suggestion search dropdown "<suggestion>"
    Examples:
      | TCID       | email                     | password       | roles            | suggestion |
      | TC-ID-0027 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | ED         |

  @positiveTest @pagination
  Scenario: TCA-13 User wants to navigate pagination pages
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User move another page
    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0028 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @positiveTest @downloadArchieveProduct
  Scenario: TCA-14 User wants to download the product list page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User download archieve data product
    Examples:
      | TCID       | email                     | password       | roles           |
      | TC-ID-0029 | inventoryleader@gmail.com | Mti1234567890- | Inventory Staff |

  @positiveTest @downloadArchieveProduct @specific
  Scenario: TCA-15 User wants to download data after applying specific filters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    Then User filters approval "<filter>"
    And User download archieve data product
    Examples:
      | TCID       | email                     | password       | roles           | filter   |
      | TC-ID-0030 | inventoryleader@gmail.com | Mti1234567890- | Inventory Staff | Approved |

  @positiveTest @checkSortByRole
  Scenario: TCA-16 The user wants to view the product data display order according to their role
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And The user views data according to their role leader
    Examples:
      | TCID       | email                     | password       | roles            |
      | TC-ID-0031 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest @checkSortByRole
  Scenario: TCA-17 The user wants to view the product data display order according to their role
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And The user views data according to their role staff
    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0032 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @positiveTest @logout
  Scenario: TCA-18 The user wants to log out of the IMS application
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User logout of the application
    Examples:
      | TCID       | email                     | password       | roles                          |
      | TC-ID-0033 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
      | TC-ID-0034 | prc_lead@mail.com         | Mti12345!@#$%  | Delivery Operation Leader      |
      | TC-ID-0035 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |
      | TC-ID-0036 | invent.staff@mail.com     | Mti1234567890- | Inventory Staff                |

  @positiveTest @createdProduct
  Scenario: TCA-19 User wants to create a product
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User wants to create a product "<tag>"
    Examples:
      | TCID       | email                     | password       | roles            | tag    |
      | TC-ID-0037 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Single |
      | TC-ID-0038 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Bundle |

  @positiveTest @verifyProductType
  Scenario: TCA-20 User wants to verify the product type
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User wants to verify product type
    Examples:
      | TCID       | email                     | password       |
      | TC-ID-0039 | inventoryleader@gmail.com | Mti1234567890- |

  @positiveTest @insertAllCharacter
  Scenario: TCA-21 User wants to verify the product type
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User wants to input all characters
    Examples:
      | TCID       | email                     | password       |
      | TC-ID-0040 | inventoryleader@gmail.com | Mti1234567890- |

  @positiveTest @negativeTest @insertNewCategoryProduct
  Scenario: TCA-22 User wants to add a new product category
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User wants to add a new product category
    Examples:
      | TCID       | email                     | password       |
      | TC-ID-0041 | inventoryleader@gmail.com | Mti1234567890- |

  @positiveTest @addProduct @SN
  Scenario: TCA-23 User wants to add a new product with SN
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And  User creates a product that has a serial number
    Examples:
      | TCID       | email                 | password       |
      | TC-ID-0042 | invent.staff@mail.com | Mti1234567890- |

  @positiveTest @created @verify @single @bundle
  Scenario: TCA-24 User adds a new product by selecting both single and bundle types
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User adds a new product by selecting both single and bundle types "<tag>"
    Examples:
      | TCID       | email                     | password       | roles            | tag    |
      | TC-ID-0043 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Single |
      | TC-ID-0044 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Bundle |

  @negativeTest @created @verifyValidation
  Scenario: TCA-25 User wants to ensure that bundle product validation requires at least one item to be checked
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User wants to ensure that bundle product validation requires at least one item
    Examples:
      | TCID       | email                     | password       | roles            |
      | TC-ID-0045 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest @created @barcode
  Scenario: TCA-26 User wants to create a product that has a barcode
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User wants to create a product that has a barcode
    Examples:
      | TCID       | email                     | password       | roles            |
      | TC-ID-0046 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest @created @bundle @battery @adaptor @baterryCover @printCover @dongleCable
  Scenario: TCA-27 User creates a bundle product
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User creates a bundle product "<bundle>"
    Examples:
      | TCID       | email                     | password       | roles            | bundle         |
      # | TC-ID-0047 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | battery        |
      # | TC-ID-0048 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | adaptor        |
      | TC-ID-0049 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Tutup Baterai  |
      | TC-ID-0050 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Cover Print    |
      | TC-ID-0051 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Kabel (Dongle) |

  @negativeTest @insertCharacter @productName
  Scenario: TCA-28 User inputs more than 255 characters
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User inputs more than 255 characters
    Examples:
      | TCID       | email                     | password       |
      | TC-ID-0052 | inventoryleader@gmail.com | Mti1234567890- |

  # @negativeTest @timeOut @expriedSession
  # Scenario: TCA-29 User checks session timeout after 10 minutes of inactivity
  #   Given User opens Yokke dashboard
  #   When User logs in with "<email>" and "<password>"
  #   Then User opens data product sub-menu
  #   And User checks session timeout after 10 minutes of inactivity
  #   Examples:
  #     |  TCID      |        email                 |     password       |
  #     | TC-ID-0052 |  inventoryleader@gmail.com |  Mti1234567890-    |

  @postiveTest @approveProduct
  Scenario: TCA-30 User wants to approve the product
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters approval "<filter>"
    Then User wants to approve the product
    Examples:
      | TCID       | email                     | password       | roles            | filter           |
      | TC-ID-0053 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Waiting Approval |

  @postiveTest @rejectProduct
  Scenario: TCA-31 User wants to reject the product
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters approval "<filter>"
    Then User wants to reject the product
    Examples:
      | TCID       | email                     | password       | roles            | filter           |
      | TC-ID-0054 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Waiting Approval |

  @postiveTest @cancelApprovalProduct
  Scenario: TCA-32 User wants to reject the product
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters approval "<filter>"
    Then User wants to cancel or back
    Examples:
      | TCID       | email                     | password       | roles            | filter           |
      | TC-ID-0055 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Waiting Approval |

  @negativeTest @reject @reason @maxCharacter
  Scenario: TCA-33 User cannot input more than 200 characters for the reason
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters approval "<filter>"
    Then User cannot input more than 200 characters
    Examples:
      | TCID       | email                     | password       | roles            | filter           |
      | TC-ID-0056 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Waiting Approval |

  @positiveTest @verify @ActivityHistory
  Scenario: TCA-34 User wants to verify the activity log
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters approval "<filter>"
    Then User wants to verify the activity log
    Examples:
      | TCID       | email                     | password       | roles            | filter   |
      | TC-ID-0057 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Rejected |

  @positiveTest @Reject @cancelModalConfirmation
  Scenario: TCA-35 User wants to close the modal and cancel the modal
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters approval "<filter>"
    Then User wants to close the modal and cancel the modal
    Examples:
      | TCID       | email                     | password       | roles            | filter           |
      | TC-ID-0058 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Waiting Approval |

  @positiveTest @detailProduct @waitingApproval
  Scenario: TCA-36 User wants to view product details with the status of waiting for approval
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters approval "<filter>"
    Then User view details with waiting approval
    Examples:
      | TCID       | email                     | password       | roles            | filter           |
      | TC-ID-0059 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Waiting Approval |

  @positiveTest @detailProduct @approved
  Scenario: TCA-37 User wants to view product details with the status of approved
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters approval "<filter>"
    Then User view details with approved
    Examples:
      | TCID       | email                     | password       | roles            | filter   |
      | TC-ID-0060 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Approved |

  @positiveTest @detailProduct @rejected
  Scenario: TCA-38 User wants to view product details with the status of rejected
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters approval "<filter>"
    Then User view details with rejected
    Examples:
      | TCID       | email                     | password       | roles            | filter   |
      | TC-ID-0061 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Rejected |

  @positiveTest @detailProduct @back
  Scenario: TCA-39 User wants to view product details with the status of rejected
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters approval "<filter>"
    Then User view details and back or next
    Examples:
      | TCID       | email                     | password       | roles            | filter   |
      | TC-ID-0061 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Rejected |

  @positiveTest @recreate
  Scenario: TCA-40 User wants to recreate product data
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters approval "<filter>"
    Then User wants to recreate product data
    Examples:
      | TCID       | email                     | password       | roles            | filter   |
      | TC-ID-0062 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Rejected |

  @positiveTest @recreate @cancel
  Scenario: TCA-41 User wants to cancel recreate product data
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters approval "<filter>"
    Then User wants to cancel recreate product data
    Examples:
      | TCID       | email                 | password       | roles           | filter   |
      | TC-ID-0063 | invent.staff@mail.com | Mti1234567890- | Inventory Staff | Rejected |

  @positiveTest @editProduct
  Scenario: TCA-42 User wants to change a product that has already been approved
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters approval "<filter>"
    Then User wants to edit a product that has already been approved
    Examples:
      | TCID       | email                     | password       | roles            | filter   |
      | TC-ID-0064 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Approved |

  @positiveTest @editProduct @cancel
  Scenario: TCA-43 User planned to change an approved product but canceled
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data product sub-menu
    And User filters approval "<filter>"
    Then User wants to edit a product but canceled
    Examples:
      | TCID       | email                     | password       | roles            | filter   |
      | TC-ID-0065 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | Approved |

  @positiveTest @createUser @superAdmin
  Scenario: TCA-44 User want to make new user
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then Super admin creates a new user
    Examples:
      | TCID       | email                 | password       | roles       |
      | TC-ID-0066 | admin_mti@yokke.co.id | Mti1234567890- | Super admin |



