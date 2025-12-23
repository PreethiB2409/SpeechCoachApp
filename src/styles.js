// src/styles.ts
import { StyleSheet } from 'react-native';
import { ms, s, vs } from 'react-native-size-matters';

export default StyleSheet.create({
  // ====== GLOBAL CONTAINERS ======
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  scroll_container: {
    flexGrow: 1,
    backgroundColor: '#fff',
  },

  // ====== PRIMARY BUTTON ======
  primary_button: {
    backgroundColor: '#F5D9E5',
    paddingVertical: vs(14),
    borderRadius: s(24),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: vs(10),
  },
  primary_buttonText: {
    color: '#453071',
    fontSize: ms(18),
    fontWeight: '700',
  },

  // ====== TEXT INPUT ======
  input: {
    backgroundColor: '#fff',
    paddingHorizontal: s(14),
    paddingVertical: vs(12),
    borderRadius: s(10),
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: vs(12),
    fontSize: ms(16),
    color: "#212525",
  },

  // ====== ONBOARDING FLOW ======
  onboarding_container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  onboarding_top: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  onboarding_imageWrapper: {
    width: '100%',
    height: '80%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: vs(-36),
  },
  onboarding_image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  onboarding_description: {
    fontSize: ms(24),
    color: '#212525',
    fontWeight: '700',
    textAlign: 'center',
    marginTop: vs(100),
    paddingHorizontal: s(50),
  },
  onboarding_bottom: {
    padding: s(28),
    backgroundColor: '#fff',
  },
  onboarding_dotsWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: vs(20),
  },
  onboarding_dot: {
    width: s(8),
    height: s(8),
    backgroundColor: '#453071',
    borderRadius: s(4),
    marginHorizontal: s(4),
  },
  onboarding_dotActive: {
    width: s(24),
    height: s(8),
    backgroundColor: '#F5D9E5',
    borderRadius: s(4),
    marginHorizontal: s(4),
  },

  // ====== AUTH SCREEN ======
container: {
  flex: 1,
  backgroundColor: "#ffffff",
},

/* HEADER */
header: {
  width: "100%",
  height: vs(240),
  backgroundColor: "#F5D9E5",
  borderBottomLeftRadius: s(40),
  borderBottomRightRadius: s(40),
  overflow: "hidden",
  position: "relative",
  paddingTop: vs(70),
  paddingHorizontal: s(30),
},

headerSvg: {
  position: "absolute",
  top: 100,
  left: 150,
},

headerTextWrapper: {
  marginTop: vs(10),
},

headerTitle: {
  fontSize: ms(28),
  fontWeight: "700",
  color: "#212525",
  lineHeight: ms(34),
},

headerSubtitle: {
  fontSize: ms(14),
  color: "#212525",
  marginTop: vs(8),
},

/* CARD */
cardContainer: {
  flex: 1,
  backgroundColor: "#ffffff",
  marginTop: -vs(60),
  borderTopLeftRadius: s(30),
  borderTopRightRadius: s(30),
  paddingHorizontal: s(28),
  paddingTop: vs(30),
},

/* TEXT LABELS */
inputLabel: {
  fontSize: ms(16),
  fontWeight: "700",
  color: "#212525",
  marginBottom: vs(6),
  marginTop: vs(6),
},

/* INPUT */
input: {
  backgroundColor: "#fff",
  borderWidth: 1,
  borderColor: "#d1cfcf",
  paddingHorizontal: s(16),
  paddingVertical: vs(14),
  borderRadius: s(12),
  fontSize: ms(14),
  marginBottom: vs(10),
},

forgotPassword: {
  alignSelf: "flex-end",
  marginTop: vs(2),
  color: "#212525",
  fontSize: ms(13),
  fontWeight: "500",
},

/* FOOTER SWITCH */
footerText: {
  textAlign: "center",
  marginTop: vs(20),
  fontSize: ms(14),
  color: "#21252580",
},

footerLink: {
  color: "#453071",
  fontWeight: "700",
},

/* DIVIDER */
dividerWrapper: {
  flexDirection: "row",
  alignItems: "center",
  marginVertical: vs(20),
},

divider: {
  flex: 1,
  height: vs(1),
  backgroundColor: "#e5e5e5",
},

dividerText: {
  marginHorizontal: s(10),
  color: "#21252580",
  fontSize: ms(14),
},

/* GOOGLE BUTTON */
googleButton: {
  borderWidth: 1.2,
  borderColor: "#212525",
  flexDirection: "row",
  alignItems: "center",
  paddingVertical: vs(14),
  borderRadius: s(40),
  justifyContent: "center",
},

googleText: {
  marginLeft: s(10),
  fontSize: ms(16),
  fontWeight: "500",
  color: "#212525",
},

  // ====== HOME SCREEN ======
  home_container: {
    padding: s(20),
    paddingBottom: vs(60),
    backgroundColor: '#ffffff',
  },

  home_greeting: {
    fontSize: ms(26),
    fontWeight: '700',
    color: '#212525',
    marginBottom: vs(20),
    marginTop: vs(40),
  },

  home_sectionTitle: {
    fontSize: ms(22),
    fontWeight: '700',
    color: '#212525',
    marginTop: vs(20),
  },

  home_card: {
    backgroundColor: '#f5d9e5',
    padding: s(20),
    borderRadius: s(16),
    shadowColor: '#eee',
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: vs(4) },
    shadowRadius: s(20),
    overflow: "hidden",
  },
  headerhomeSvg: {
    position: "absolute",
    top: -10,
    left: 100,
  },
  home_cardTitle: {
    fontSize: ms(16),
    fontWeight: '500',
    color: '#000',
    marginBottom: vs(10),
  },
  home_word: {
    fontSize: ms(28),
    fontWeight: '700',
    color: '#000',
    marginBottom: vs(4),
  },
  home_pronounce: {
    fontSize: ms(14),
    color: 'rgba(0,0,0,0.7)',
    marginBottom: vs(10),
  },
  home_wordDescription: {
    fontSize: ms(14),
    color: 'rgba(0,0,0,0.8)',
    marginTop: vs(10),
  },

  // Feature cards
  home_featureCard: {
    backgroundColor: '#fafafa',
    padding: s(16),
    borderRadius: s(16),
    marginTop: vs(16),
    flexDirection: 'row',
    alignItems: 'normal',
    shadowColor: '#eee',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: vs(4) },
    shadowRadius: s(20),
    borderWidth: 1,
    borderColor: '#e3e2e2ff',
  },
  home_featureTextWrapper: {
    flex: 1,
  },
  home_featureTitle: {
    fontSize: ms(16),
    fontWeight: '700',
    color: '#212525',
    marginBottom: vs(12),
    marginTop: vs(4)
  },
  home_featureDesc: {
    fontSize: ms(14),
    color: 'rgba(33, 37, 37, 0.8)',
    fontWeight: "500",
  },
  home_featureImage: {
    width: s(100),
    height: s(100),
    marginLeft: s(10),
    borderRadius: s(16),
  },

  // ====== JOURNAL SCREEN ======
  journal_container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  journal_scroll: {
    padding: s(20),
    paddingBottom: vs(120),
  },

  journal_title: {
    fontSize: ms(24),
    fontWeight: '700',
    color: '#212525',
    marginBottom: vs(20),
    marginTop: vs(40),
  },

  journal_sectionTitle: {
    fontSize: ms(22),
    fontWeight: '600',
    color: '#212525',
    marginBottom: vs(10),
  },

  journal_entryCard: {
    backgroundColor: '#f6f6f5',
    padding: s(14),
    borderRadius: s(10),
    marginBottom: vs(10),
    borderWidth: 1,
    borderColor: 'rgba(209,207,207,0.3)',
    shadowColor: '#eee',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: vs(4) },
    shadowRadius: s(10),
  },

  journal_entryTitle: {
    fontSize: ms(16),
    fontWeight: '600',
    color: '#212525',
  },

  journal_entryDate: {
    fontSize: ms(14),
    color: 'rgba(33,37,37,0.5)',
    marginTop: vs(4),
  },

  journal_fab: {
    position: 'absolute',
    bottom: vs(24),
    right: s(24),
    width: s(57),
    height: s(57),
    backgroundColor: '#F5D9E5',
    borderRadius: s(30),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#aaa',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: vs(4) },
    shadowRadius: s(8),
  },

 // ====== PROGRESS SCREEN ======
  progress_container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  progress_scroll: {
    padding: s(20),
    paddingBottom: vs(80),
  },

  progress_title: {
    fontSize: ms(24),
    fontWeight: '700',
    color: '#212525',
    marginBottom: vs(20),
    marginTop: vs(40),
  },

  progress_card: {
    marginLeft: s(-5),
  },

  progress_imageScale:{
    transform: [{ scale: 1.09 }],
  },
  
  // ===== PROFILE SCREEN =====
  profile_container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: s(20),
  },

  profile_title: {
    fontSize: ms(24),
    fontWeight: '700',
    color: '#212525',
    marginBottom: vs(20),
    marginTop: vs(40),
  },

  profile_card: {
    backgroundColor: '#f5d9e5',
    padding: s(20),
    borderRadius: s(20),
    marginBottom: vs(20),
  },

  profile_row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: vs(20),
  },

  // LEFT SIDE
  profile_left: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  profile_iconCircle: {
    width: s(40),
    height: s(40),
    borderRadius: s(20),
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: s(12),
  },

  profile_icon: {
    fontSize: ms(20),
  },

  profile_userName: {
    fontSize: ms(20),
    fontWeight: '700',
    color: '#212525',
  },

  // RIGHT SIDE
  profile_right: {
    alignItems: 'flex-end',
  },

  profile_progressLabel: {
    fontSize: ms(12),
    color: '#444',
  },

  profile_progressValue: {
    fontSize: ms(26),
    fontWeight: '700',
    color: '#212525',
    marginTop: vs(2),
  },

  // PROGRESS BAR
  profile_progressBarBackground: {
    width: '100%',
    height: vs(12),
    backgroundColor: '#dbc7d8',
    borderRadius: vs(10),
    overflow: 'hidden',
  },

  profile_progressBarFill: {
    width: '83%',   // match the 83% progress
    height: '100%',
    backgroundColor: '#3a2a6a',
    borderRadius: vs(10),
  },

  profile_listContainer: {
    marginTop: vs(10),
  },

  profile_listItem: {
    flexDirection: 'row',           // Added to place icon and text side by side
    alignItems: 'center',           // Added to center icon and text vertically
    backgroundColor: '#f6f6f5',
    padding: s(14),
    borderRadius: s(8),
    marginBottom: vs(12),
    borderWidth: 1,
    borderColor: 'rgba(209,207,207,0.3)',
    gap: s(12),                     // Added spacing between icon and text
  },

  profile_listText: {
    fontSize: ms(14),
    color: '#212525',
    fontWeight: "600",
  },

  // ===== CONFIDENCE & SKILL BUILDING =====
  screen_container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: s(20),
  },

  back_button: {
    position: 'absolute',
    top: vs(60),
    left: vs(16),
    padding: s(6),
    zIndex: 10,
  },
  back_button_text: {
    fontSize: ms(24),
    color: '#212525',
  },

  screen_title: {
    fontSize: ms(24),
    fontWeight: '700',
    color: '#212525',
    marginBottom: vs(8),
    marginTop: vs(80),
  },

  screen_subtext: {
    fontSize: ms(14),
    color: '#6D6D6D',
    lineHeight: ms(20),
    marginBottom: vs(16),
  },

  card: {
    backgroundColor: '#FAFAFA',
    padding: s(18),
    borderRadius: s(16),
    marginBottom: vs(18),
    borderWidth: 1,
    borderColor: '#e3e2e2ff',
    shadowColor: '#EEE',
    shadowOpacity: 0.3,
    shadowRadius: s(10),
    shadowOffset: { width: 0, height: vs(3) },
    elevation: 2,
  },

  card_title: {
    fontSize: ms(16),
    fontWeight: '700',
    color: '#212525',
    marginBottom: vs(6),
  },

  card_text: {
    fontSize: ms(14),
    color: '#5A5A5A',
    lineHeight: ms(18),
  },

    // ====== SPEECH PRACTICE + CONTENT CREATION (ALL STEPS) ======
  step_container: {
    paddingHorizontal: s(24),
    paddingTop: vs(90),
    paddingBottom: vs(30),
    backgroundColor: "#FFFFFF",
    minHeight: "100%",
  },

  step_backButton: {
    position: "absolute",
    top: vs(56),
    left: vs(16),
    padding: s(6),
    zIndex: 10,
  },
  step_backButtonText: {
    fontSize: ms(24),
    color: "#212525",
  },

  step_title: {
    fontSize: ms(24),
    fontWeight: "700",
    color: "#212525",
    marginBottom: vs(8),
  },

  step_subtitle: {
    fontSize: ms(16),
    color: "rgba(33,37,37,0.75)",
    marginBottom: vs(20),
    width: "90%",
  },

  // Next button
  step_nextButton: {
    backgroundColor: "#F5D9E5",
    paddingVertical: vs(14),
    borderRadius: s(24),
    alignItems: "center",
    justifyContent: "center",
    marginTop: vs(24),
  },
  step_nextText: {
    color: "#453071",
    fontSize: ms(18),
    fontWeight: "700",
  },

  step_nextSpeechButton: {
    backgroundColor: "#F5D9E5",
    paddingVertical: vs(14),
    borderRadius: s(24),
    alignItems: "center",
    justifyContent: "center",
    marginTop: vs(24),
  },

  step_nextSpeech2Button: {
    backgroundColor: "#F5D9E5",
    paddingVertical: vs(14),
    borderRadius: s(24),
    alignItems: "center",
    justifyContent: "center",
    marginTop: vs(24),
  },

  // Labels ("Mode", "Size", "Demographic", etc.)
  step_label: {
    marginBottom: vs(4),
    fontSize: ms(18),
    fontWeight: "600",
    color: "#212525",
  },

  // Generic input box (text, read-only, select)
  step_inputBox: {
    height: vs(50),
    borderWidth: 1,
    borderColor: "#d1cfcf",
    borderRadius: s(10),
    justifyContent: "center",
    paddingHorizontal: s(16),
    backgroundColor: "#fff",
    marginBottom: vs(16),
    fontSize: ms(16),
  },
  step_inputPlaceholder: {
    fontSize: ms(16),
    color: "rgba(33,37,37,0.5)",
  },

  // Dropdown (Step 4 & 5)
  step_dropdown: {
    height: vs(50),
    borderWidth: 1,
    borderColor: "#d1cfcf",
    borderRadius: s(10),
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: s(16),
    flexDirection: "row",
    backgroundColor: "#fff",
    marginBottom: s(16),
  },
  step_dropdownText: {
    fontSize: ms(14),
    color: "#909292",
  },
  step_dropdownArrow: {
    fontSize: ms(18),
    color: "#212525",
  },
  step_dropdownMenu: {
    borderWidth: 1,
    borderColor: "#d1cfcf",
    borderRadius: s(10),
    marginTop: vs(4),
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  step_dropdownItem: {
    paddingVertical: vs(14),
    paddingHorizontal: s(16),
  },
  step_dropdownItemText: {
    fontSize: ms(14),
    color: "#212525",
  },
  step_dropdownItemSelected: {
    backgroundColor: "#f5d9e5",
  },

  // Checkbox rows (Step 3 & Step 5)
  step_checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: vs(8),
  },
  step_checkbox: {
    width: s(20),
    height: s(20),
    borderWidth: 2,
    borderRadius: s(4),
    borderColor: "#453071",
    marginRight: s(12),
  },
  step_checkboxChecked: {
    backgroundColor: "#453071",
  },
  step_checkboxLabel: {
    fontSize: ms(16),
    color: "#212525",
  },

  // Section headers ("Mode Settings", "Tracking", etc.)
  step_sectionTitle: {
    fontSize: ms(20),
    fontWeight: "700",
    color: "#212525",
    marginTop: vs(16),
    marginBottom: vs(10),
  },

  // Video / media area (step 6)
  videoContainer: {
    width: "100%",
    height: vs(160),
    borderRadius: s(12),
    borderWidth: 1,
    borderColor: "#E5E5E5",
    overflow: "hidden",
    marginTop: vs(16),
    marginBottom: vs(24),
  },

  video: {
    width: "100%",
    height: "100%",
  },

  videoPlaceholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
  },

  listItem: {
    fontSize: ms(16),
    color: "#212525",
    marginBottom: vs(10),
  },

  dropdownOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.25)",
    justifyContent: "center",
    paddingHorizontal: 40,
  },

  dropdownModal: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d1cfcf",
    overflow: "hidden",
  },

  dropdown_container: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#d1d1d1",
    borderRadius: 20,
    paddingHorizontal: 20,
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
  },

  section_title: {
  fontSize: 20,
  fontWeight: "700",
  color: "#212525",
  marginTop: 24,
  marginBottom: 12,
},

grid_row: {
  flexDirection: "row",
  justifyContent: "space-between",
},

});
