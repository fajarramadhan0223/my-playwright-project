@modul4
Feature: Module 4 IMS Web FKM Project Yokke

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-01 User can access Monitoring details after login
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens "Monitoring" detail page

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @negativeTest @accessDetailMonitoring
  Scenario: TCA-02 User can access Monitoring details section "riwayat status" data no result
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data detail in riwayat status data no result

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-03 Accessing data detail Monitoring page riwayat status
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then User opens data detail in Monitoring page riwayat status

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-04 User views and closes "kelengkapan EDC" modal in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then Monitoring details section riwayat status show modal field kelengkapan edc and close modal

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-05 User navigates back from "kelengkapan EDC" modal in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then User opens data detail in Monitoring page riwayat status show modal kelengkapan edc and click back

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-06 User views and closes "Health Check EDC" modal in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then User opens data detail in Monitoring page riwayat status show modal health check edc and close modal

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-07 User navigates back from "Health Check EDC" modal in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then User opens data detail in Monitoring page riwayat status show modal health check edc and click back

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-08 User views and closes "informasi aplikasi & jaringan" modal in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then User opens data detail in Monitoring page riwayat status show modal data informasi aplikasi & jaringan and close modal

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-09 User navigates back from "informasi aplikasi & jaringan" modal in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then User opens data detail in Monitoring page riwayat statusdata informasi aplikasi & jaringan and click back

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-10 User views and closes "Alasan Bukan Prioritas" modal in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then User opens data detail in Monitoring page riwayat status show modal data alasan bukan prioritas and close modal

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-11 User navigates back from "Alasan Bukan Prioritas" modal in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then User opens data detail in Monitoring page riwayat status data alasan bukan prioritas and click back

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-12 User views and closes "PIC Merchant" modal in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then User opens data detail in Monitoring page riwayat status show modal data informasi pic merchant and close modal

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-13 User navigates back from "PIC Merchant" modal in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then User opens data detail in Monitoring page riwayat status data informasi pic merchant and click back

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-14 User views and closes "training material" modal in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then User opens data detail in Monitoring page riwayat status show modal data training material and close modal

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-15 User navigates back from "training material" modal in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then User opens data detail in Monitoring page riwayat status data training material and click back

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-16 User opens location link (latitude & longitude) from Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then User opens data detail monitoring section riwayat status verify link Latitude and Longitude

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-17 User opens verify date task from Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then User opens data detail monitoring section riwayat status verify date task

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-18 User opens verify foto task from Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    # And user opens data menus preventive Maintenance
    Then User opens data detail monitoring section riwayat status verify foto task

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-19 User views field "kelengkapan EDC" label EDC Baik in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    # And user opens data menus preventive Maintenance
    Then Monitoring details section riwayat status show field kelengkapan edc baik

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |
  # | TC-ID-002 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader               |
  # | TC-ID-003 | akun_mti_15@yokke.co.id   | Mti1234!@#$    | Delivery Operation Leader      |
  # | TC-ID-004 | opetepro@gmail.com        | Mti1234567890- | Operational Technology Project |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-20 User views field "kelengkapan EDC" label EDC Problem in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then Monitoring details section riwayat status show field kelengkapan edc problem

    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-21 User views field "Health Check" label EDC Baik in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    # And user opens data menus preventive Maintenance
    Then Monitoring details section riwayat status show label HC edc baik

    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-22 User views field "Health Check" label EDC Problem in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then Monitoring details section riwayat status show label HC edc problem

    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-23 User views field "Training Material" label Dilakukan Training in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then Monitoring details section riwayat status show label Training Material Dilakukan Training

    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-24 User views field "Training Material" label Tidak Dilakukan Training in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then Monitoring details section riwayat status show label Training Material Tidak Dilakukan Training

    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-25 User click pagination in Monitoring detail section "Riwayat status"
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    # And user opens data menus preventive Maintenance
    Then User click pagination list riwayat status

    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-26 User views modal "Kelengkapan EDC" in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    # And user opens data menus preventive Maintenance
    Then Monitoring details section riwayat status show modal field kelengkapan edc

    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-27 User views modal "Health Check" in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    # And user opens data menus preventive Maintenance
    Then Monitoring details section riwayat status show modal field Health Check

    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-28 User views modal "Informasi Aplikasi & Jaringan" in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then Monitoring details section riwayat status show modal field informasi aplikasi & jaringan

    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-29 User views modal "Alasan Bukan Prioritas" in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then Monitoring details section riwayat status show modal field alasan bukan prioritas

    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-30 User views modal "informasi pic merchant" in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then Monitoring details section riwayat status show modal field informasi pic merchant

    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-31 User views modal "Training Material" in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then Monitoring details section riwayat status show modal field training material

    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |


  @postiveTest @accessDetailMonitoring
  Scenario: TCA-32 User views modal "Informasi Aplikasi & jaringan" selected "Konven" in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then Monitoring details section riwayat status verify selected konven

    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-33 User views modal "Informasi Aplikasi & jaringan" selected "Android" in Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then Monitoring details section riwayat status verify selected android

    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @negativeTest @accessDetailMonitoring
  Scenario: TCA-34 User views field "Recon Result" unmatch
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then Monitoring details section riwayat status verify field recon result unmatch

    Examples:
      | TCID       | email                 | password       | roles           |
      | TC-ID-0001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  # Section Automation Corrective Maintenance
  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-35 User views detail Corrective Maintenance
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then verify detail data CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-36 User views detail CM riwayat status order by desc
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then verify status history data based on the most recent date

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-37 User opens location link (latitude & longitude) from detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then click link latitude and longitude detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @negativeTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-38 User views detail CM field "Recon Result" unmatch
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then details CM section riwayat status verify field recon result unmatch

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-39 User views detail CM field "Jenis pekerjaan" CM-Visit
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then details CM section riwayat status verify field jenis pekerjaan filled cm-visit

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  # harus cari caseID yang ada isinya tidak | comment dulu
  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-40 User views detail CM field "Kesesuaian case ID" Tidak
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then details CM section riwayat status verify field kesesuaian case id filled tidak

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000224126 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-41 User views detail CM field "Butuh EDC Pengganti" Ya
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then details CM section riwayat status verify field Butuh EDC pengganti filled YA

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-42 User click pagination in CM detail section "Riwayat status"
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then details CM section riwayat click pagination list riwayat status

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @postiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-43 User opens verify foto task from CM detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then opens data detail CM section riwayat status verify foto task

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @postiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-44 User views field "kelengkapan EDC" label EDC Problem in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then CM details section riwayat status show field kelengkapan edc problem

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @postiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-45 User views field "Health Check" label EDC Problem in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then verify cm show label label HC edc problem

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @postiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-46 User views field "Training Material" label Dilakukan Training in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then verify CM show label Training Material Dilakukan Training

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-47 User views detail CM field "Jenis pekerjaan" CM-Thermal
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then verify detail CM field jenis pekerjaan filled cm-thermal

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000224126 |

  @postiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-48 User views field "Training Material" label Tidak Dilakukan Training in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then verify CM show label Training Material Tidak Dilakukan Training

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000224126 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-49 User views detail CM field "Butuh EDC Pengganti" Tidak
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then details CM section riwayat status verify field Butuh EDC pengganti filled Tidak

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000224126 |


  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-50 User views modal "Kelengkapan EDC" in CM detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then CM details section riwayat status show modal field kelengkapan edc

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-51 User views modal "Health Check" in CM detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then CM details section riwayat status show modal field Health Check

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-52 User views modal "Informasi Aplikasi & Jaringan" in CM detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then CM details section riwayat status show modal field informasi aplikasi & jaringan

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-53 User views modal "Alasan Bukan Prioritas" in CM detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then CM details section riwayat status show modal field alasan bukan prioritas

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-54 User views modal "informasi pic merchant" in CM detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then CM details section riwayat status show modal field informasi pic merchant

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-55 User views modal "Training Material" in CM detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then CM details section riwayat status show modal field training material

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @downloadArchieveRiwayatStatusPM
  Scenario: TCA-56 User wants to download the Riwayat Status PM list page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And user opens data menus preventive Maintenance
    Then User download archieve data riwayat status

    Examples:
      | TCID      | email                     | password       | roles            |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader |

  @positiveTest @downloadArchieveRiwayatStatusCM
  Scenario: TCA-57 User MTI wants to download the Riwayat Status CM list page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then User download archieve data riwayat status cm

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @downloadArchieveRiwayatStatusCM
  Scenario: TCA-58 User role wants to download the Riwayat Status CM list page
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search datas by case ID "<caseID>"
    Then User download archieve data riwayat status cm

    Examples:
      | TCID      | email                       | password       | roles                   | caseID        |
      | TC-ID-001 | vendor_visionet_wh@mail.com | Mti1234567890- | Vendor Admin Pemasangan | 0000123456788 |
      | TC-ID-002 | akun_mti_78@yokke.co.id     | Mti1234567890- | SP Admin Pemasangan     | 000012345677  |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-59 User views field "kelengkapan EDC" label EDC Baik in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then CM details section riwayat status show field kelengkapan edc baik

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223707 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-60 User views field "Health Check" label EDC Baik in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then CM details section riwayat status show field health check baik

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223661 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-61 User views modal and close "Kelengkapan EDC" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user show modal and close field kelengkapan edc in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-62 User views modal and back "Kelengkapan EDC" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user show modal and back field kelengkapan edc in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-63 User views modal and close "Health Check" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user show modal and close field health check in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-64 User views modal and back "Health Check" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user show modal and back field health check in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-65 User views modal and close "Informasi Aplikasi & Jaringan" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user show modal and close field aplikasi & jaringan in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-66 User views modal and back "Informasi Aplikasi & Jaringan" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user show modal and back field aplikasi & jaringan in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @postiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-67 User views modal "Informasi Aplikasi & jaringan" selected "Konven" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user verify selected konven in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223661 |

  @postiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-68 User views modal "Informasi Aplikasi & jaringan" selected "Android" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user verify selected Android in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  # ini data nya masih kosong jadi belum bisa running automation nya, mulai dari line ini
  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-70 User views modal and close "alasan bukan prioritas" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user show modal and close field alasan bukan prioritas in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-71 User views modal and back "alasan bukan prioritas" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user show modal and back field alasan bukan prioritas in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-72 User views modal and close "informasi pic merchant" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user show modal and close field informasi pic merchant in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-73 User views modal and back "informasi pic merchant" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user show modal and back field informasi pic merchant in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-74 User views modal and close "training material" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user show modal and close field training material in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-75 User views modal and back "training material" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user show modal and back field training material in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-76 User views modal "Kesesuaian CaseId Tidak" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user show modal field Kesesuaian CaseId Tidak in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID       |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 000012345677 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-77 User views modal and close "Kesesuaian CaseId Tidak" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user show modal and close field Kesesuaian CaseId Tidak in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID       |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 000012345677 |

  @positiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-78 User views modal and back "Kesesuaian CaseId Tidak" in detail CM
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then user show modal and back field Kesesuaian CaseId Tidak in detail CM

    Examples:
      | TCID      | email                     | password       | roles            | caseID       |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 000012345677 |

  @postiveTest @accessDetailCorrectiveMaintenance
  Scenario: TCA-79 User opens verify Link WO Digital from CM detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then opens data detail CM section riwayat status verify link wo digital

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000005700 |

  @postiveTest @accessDetailMonitoring
  Scenario: TCA-80 User opens verify link wo digital from Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then User opens data detail monitoring section riwayat status verify link wo digital

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  # data yang ready belum ada
  @postiveTest @accessDetailMonitoring
  Scenario: TCA-81 User opens verify Recon Result "Match" from Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then Monitoring details section riwayat status verify field recon result Match

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  # data yang ready belum ada
  @postiveTest @accessDetailMonitoring
  Scenario: TCA-82 User opens verify Test Transaction RP 12/13/15 "YES & NO" from Monitoring detail
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    Then Monitoring details section riwayat status verify field test transaction rp12

    Examples:
      | TCID      | email                 | password       | roles           |
      | TC-ID-001 | invent.staff@mail.com | Mti1234567890- | Inventory Staff |

  @negativeTest @accessDetailMonitoring
  Scenario: TCA-83 User opens CM details verify value Com Line Not GPRS
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then CM details verify value Com Line Not GPRS

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |


  @negativeTest @accessDetailMonitoring
  Scenario: TCA-84 User opens CM details verify value Com Line Not GPRS or wifi
    Given User opens Yokke dashboard
    When User logs in with "<email>" and "<password>"
    And access menus Corrective Maintenance
    And search data by case ID "<caseID>"
    Then CM details verify value Com Line Not GPRS or Wi-Fi

    Examples:
      | TCID      | email                     | password       | roles            | caseID      |
      | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |

# @positiveTest @createDataPlanningStockOpname
# Scenario: TCA-85 User create data planning monitoring stock opname
#   Given User opens Yokke dashboard
#   When User logs in with "<email>" and "<password>"
#   And access menu stock opname
#   Then user create data planning monitoring

#   Examples:
#     | TCID      | email                     | password       | roles            | caseID      |
#     | TC-ID-001 | inventoryleader@gmail.com | Mti1234567890- | Inventory Leader | 00000223715 |












