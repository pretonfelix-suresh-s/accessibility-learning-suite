const wcagData = [
  {
    "principle": "1. Perceivable",
    "description": "Information and user interface components must be presentable to users in ways they can perceive.",
    "guidelines": [
      {
        "id": "1.1 Text Alternatives",
        "description": "Provide text alternatives for any non-text content so that it can be changed into other forms people need, such as large print, braille, speech, symbols or simpler language.",
        "understand": "https://www.w3.org/WAI/WCAG22/Understanding/text-alternatives.html",
        "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#text-alternatives",
        "successCriteria": [
          {
            "id": "1.1.1 Non-text Content",
            "description": "All non-text content that is presented to the user has a text alternative that serves the equivalent purpose, except for the situations listed below.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#non-text-content",
            "note": NaN,
            "conditions": "Controls, Input\nIf non-text content is a control or accepts user input, then it has a name that describes its purpose. (Refer to Success Criterion 4.1.2 for additional requirements for controls and content that accepts user input.)\n\nTime-Based Media\nIf non-text content is time-based media, then text alternatives at least provide descriptive identification of the non-text content. (Refer to Guideline 1.2 for additional requirements for media.)\n\nTest\nIf non-text content is a test or exercise that would be invalid if presented in text, then text alternatives at least provide descriptive identification of the non-text content.\n\nSensory\nIf non-text content is primarily intended to create a specific sensory experience, then text alternatives at least provide descriptive identification of the non-text content.\n\nCAPTCHA\nIf the purpose of non-text content is to confirm that content is being accessed by a person rather than a computer, then text alternatives that identify and describe the purpose of the non-text content are provided, and alternative forms of CAPTCHA using output modes for different types of sensory perception are provided to accommodate different disabilities.\n\nDecoration, Formatting, Invisible\nIf non-text content is pure decoration, is used only for visual formatting, or is not presented to users, then it is implemented in a way that it can be ignored by assistive technology.\n\n"
          }
        ]
      },
      {
        "id": "1.2 Time-based Media",
        "description": "Provide alternatives for time-based media.",
        "understand": "https://www.w3.org/WAI/WCAG22/Understanding/time-based-media.html",
        "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#time-based-media",
        "successCriteria": [
          {
            "id": "1.2.1 Audio-only and Video-only (Prerecorded)",
            "description": "For prerecorded audio-only and prerecorded video-only media, the following are true, except when the audio or video is a media alternative for text and is clearly labeled as such:",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#audio-only-and-video-only-prerecorded",
            "note": NaN,
            "conditions": "Prerecorded Audio-only\nAn alternative for time-based media is provided that presents equivalent information for prerecorded audio-only content.\n\nPrerecorded Video-only\nEither an alternative for time-based media or an audio track is provided that presents equivalent information for prerecorded video-only content."
          },
          {
            "id": "1.2.2 Captions (Prerecorded)",
            "description": "Captions are provided for all prerecorded audio content in synchronized media, except when the media is a media alternative for text and is clearly labeled as such.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#captions-prerecorded",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "1.2.3 Audio Description or Media Alternative (Prerecorded)",
            "description": "An alternative for time-based media or audio description of the prerecorded video content is provided for synchronized media, except when the media is a media alternative for text and is clearly labeled as such.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/audio-description-or-media-alternative-prerecorded.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#audio-description-or-media-alternative-prerecorded",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "1.2.4 Captions (Live)",
            "description": "Captions are provided for all live audio content in synchronized media.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/captions-live.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#captions-live",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "1.2.5 Audio Description (Prerecorded)",
            "description": "Audio description is provided for all prerecorded video content in synchronized media.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/audio-description-prerecorded.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#audio-description-prerecorded",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "1.2.6 Sign Language (Prerecorded)",
            "description": "Sign language interpretation is provided for all prerecorded audio content in synchronized media.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/sign-language-prerecorded.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#sign-language-prerecorded",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "1.2.7 Extended Audio Description (Prerecorded)",
            "description": "Where pauses in foreground audio are insufficient to allow audio descriptions to convey the sense of the video, extended audio description is provided for all prerecorded video content in synchronized media.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/extended-audio-description-prerecorded.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#extended-audio-description-prerecorded",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "1.2.8 Media Alternative (Prerecorded)",
            "description": "An alternative for time-based media is provided for all prerecorded synchronized media and for all prerecorded video-only media.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/media-alternative-prerecorded.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#media-alternative-prerecorded",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "1.2.9 Audio-only (Live)",
            "description": "An alternative for time-based media that presents equivalent information for live audio-only content is provided.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/audio-only-live.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#audio-only-live",
            "note": NaN,
            "conditions": NaN
          }
        ]
      },
      {
        "id": "1.3 Adaptable",
        "description": "Create content that can be presented in different ways (for example simpler layout) without losing information or structure.",
        "understand": "https://www.w3.org/WAI/WCAG22/Understanding/adaptable.html",
        "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#adaptable",
        "successCriteria": [
          {
            "id": "1.3.1 Info and Relationships",
            "description": "Information, structure, and relationships conveyed through presentation can be programmatically determined or are available in text.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#info-and-relationships",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "1.3.2 Meaningful Sequence",
            "description": "When the sequence in which content is presented affects its meaning, a correct reading sequence can be programmatically determined.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#meaningful-sequence",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "1.3.3 Sensory Characteristics",
            "description": "Instructions provided for understanding and operating content do not rely solely on sensory characteristics of components such as shape, color, size, visual location, orientation, or sound.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#sensory-characteristics",
            "note": "For requirements related to color, refer to Guideline 1.4.",
            "conditions": NaN
          },
          {
            "id": "1.3.4 Orientation",
            "description": "Content does not restrict its view and operation to a single display orientation, such as portrait or landscape, unless a specific display orientation is essential.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/orientation.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#orientation",
            "note": "Examples where a particular display orientation may be essential are a bank check, a piano application, slides for a projector or television, or virtual reality content where content is not necessarily restricted to landscape or portrait display orientation.",
            "conditions": NaN
          },
          {
            "id": "1.3.5 Identify Input Purpose",
            "description": "The purpose of each input field collecting information about the user can be programmatically determined when:\n\n- The input field serves a purpose identified in the Input Purposes for user interface components section; and\n- The content is implemented using technologies with support for identifying the expected meaning for form input data.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#identify-input-purpose",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "1.3.6 Identify Purpose",
            "description": "In content implemented using markup languages, the purpose of user interface components, icons, and regions can be programmatically determined.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/identify-purpose.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#identify-purpose",
            "note": NaN,
            "conditions": NaN
          }
        ]
      },
      {
        "id": "1.4 Distinguishable",
        "description": "Make it easier for users to see and hear content including separating foreground from background.",
        "understand": "https://www.w3.org/WAI/WCAG22/Understanding/distinguishable.html",
        "howToMeet": "https://www.w3.org/WAI/WCAG22/Understanding/distinguishable.html",
        "successCriteria": [
          {
            "id": "1.4.1 Use of Color",
            "description": "Color is not used as the only visual means of conveying information, indicating an action, prompting a response, or distinguishing a visual element.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#use-of-color",
            "note": "This success criterion addresses color perception specifically. Other forms of perception are covered in Guideline 1.3 including programmatic access to color and other visual presentation coding.",
            "conditions": NaN
          },
          {
            "id": "1.4.2 Audio Control",
            "description": "If any audio on a web page plays automatically for more than 3 seconds, either a mechanism is available to pause or stop the audio, or a mechanism is available to control audio volume independently from the overall system volume level.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#audio-control",
            "note": "Since any content that does not meet this success criterion can interfere with a user's ability to use the whole page, all content on the web page (whether or not it is used to meet other success criteria) must meet this success criterion. See Conformance Requirement 5: Non-Interference.",
            "conditions": NaN
          },
          {
            "id": "1.4.3 Contrast (Minimum)",
            "description": "The visual presentation of text and images of text has a contrast ratio of at least 4.5:1, except for the following:",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#contrast-minimum",
            "note": NaN,
            "conditions": "Large Text\nLarge-scale text and images of large-scale text have a contrast ratio of at least 3:1;\n\nIncidental\nText or images of text that are part of an inactive user interface component, that are pure decoration, that are not visible to anyone, or that are part of a picture that contains significant other visual content, have no contrast requirement.\n\nLogotypes\nText that is part of a logo or brand name has no contrast requirement."
          },
          {
            "id": "1.4.4 Resize Text",
            "description": "Except for captions and images of text, text can be resized without assistive technology up to 200 percent without loss of content or functionality.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#resize-text",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "1.4.5 Images of Text ",
            "description": "If the technologies being used can achieve the visual presentation, text is used to convey information rather than images of text except for the following:",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/images-of-text.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#images-of-text",
            "note": "Logotypes (text that is part of a logo or brand name) are considered essential.",
            "conditions": "Customizable\nThe image of text can be visually customized to the user's requirements;\n\nEssential\nA particular presentation of text is essential to the information being conveyed."
          },
          {
            "id": "1.4.6 Contrast (Enhanced)",
            "description": "The visual presentation of text and images of text has a contrast ratio of at least 7:1, except for the following:",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#contrast-enhanced",
            "note": NaN,
            "conditions": "Large Text\nLarge-scale text and images of large-scale text have a contrast ratio of at least 4.5:1;\n\nIncidental\nText or images of text that are part of an inactive user interface component, that are pure decoration, that are not visible to anyone, or that are part of a picture that contains significant other visual content, have no contrast requirement.\n\nLogotypes\nText that is part of a logo or brand name has no contrast requirement."
          },
          {
            "id": "1.4.7 Low or No Background Audio",
            "description": "For prerecorded audio-only content that (1) contains primarily speech in the foreground, (2) is not an audio CAPTCHA or audio logo, and (3) is not vocalization intended to be primarily musical expression such as singing or rapping, at least one of the following is true:",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/low-or-no-background-audio.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#low-or-no-background-audio",
            "note": "Per the definition of \"decibel,\" background sound that meets this requirement will be approximately four times quieter than the foreground speech content.",
            "conditions": "No Background\nThe audio does not contain background sounds.\n\nTurn Off\nThe background sounds can be turned off.\n\n20 dB\nThe background sounds are at least 20 decibels lower than the foreground speech content, with the exception of occasional sounds that last for only one or two seconds."
          },
          {
            "id": "1.4.8 Visual Presentation",
            "description": "For the visual presentation of blocks of text, a mechanism is available to achieve the following:\n\n- Foreground and background colors can be selected by the user.\n- Width is no more than 80 characters or glyphs (40 if CJK).\n- Text is not justified (aligned to both the left and the right margins).\n- Line spacing (leading) is at least space-and-a-half within paragraphs, and paragraph spacing is at least 1.5 times larger than the line spacing.\n- Text can be resized without assistive technology up to 200 percent in a way that does not require the user to scroll horizontally to read a line of text on a full-screen window.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#visual-presentation",
            "note": "- Content is not required to use these values. The requirement is that a mechanism is available for users to change these presentation aspects. The mechanism can be provided by the browser or other user agent. Content is not required to provide the mechanism.\n\n- Writing systems for some languages use different presentation aspects to improve readability and legibility. If a presentation aspect in this success criterion is not used in a writing system, content in that writing system does not need to use that presentation setting and can conform without it. Authors are encouraged to follow guidance for improving readability and legibility of text in their writing system.",
            "conditions": NaN
          },
          {
            "id": "1.4.9 Images of Text (No Exception)",
            "description": "Images of text are only used for pure decoration or where a particular presentation of text is essential to the information being conveyed.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/images-of-text-no-exception.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#images-of-text-no-exception",
            "note": "Logotypes (text that is part of a logo or brand name) are considered essential.",
            "conditions": NaN
          },
          {
            "id": "1.4.10 Reflow",
            "description": "Content can be presented without loss of information or functionality, and without requiring scrolling in two dimensions for:\n\n- Vertical scrolling content at a width equivalent to 320 CSS pixels;\n- Horizontal scrolling content at a height equivalent to 256 CSS pixels.\n\nExcept for parts of the content which require two-dimensional layout for usage or meaning.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#reflow",
            "note": "- 320 CSS pixels is equivalent to a starting viewport width of 1280 CSS pixels wide at 400% zoom. For web content which is designed to scroll horizontally (e.g., with vertical text), 256 CSS pixels is equivalent to a starting viewport height of 1024 CSS pixels at 400% zoom.\n\n- Examples of content which requires two-dimensional layout are images required for understanding (such as maps and diagrams), video, games, presentations, data tables (not individual cells), and interfaces where it is necessary to keep toolbars in view while manipulating content. It is acceptable to provide two-dimensional scrolling for such parts of the content.",
            "conditions": NaN
          },
          {
            "id": "1.4.11 Non-text Contrast",
            "description": "The visual presentation of the following have a contrast ratio of at least 3:1 against adjacent color(s):",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#non-text-contrast",
            "note": NaN,
            "conditions": "User Interface Components\nVisual information required to identify user interface components and states, except for inactive components or where the appearance of the component is determined by the user agent and not modified by the author;\n\nGraphical Objects\nParts of graphics required to understand the content, except when a particular presentation of graphics is essential to the information being conveyed."
          },
          {
            "id": "1.4.12 Text Spacing",
            "description": "In content implemented using markup languages that support the following text style properties, no loss of content or functionality occurs by setting all of the following and by changing no other style property:\n\n- Line height (line spacing) to at least 1.5 times the font size;\n- Spacing following paragraphs to at least 2 times the font size;\n- Letter spacing (tracking) to at least 0.12 times the font size;\n- Word spacing to at least 0.16 times the font size.\n\nException: Human languages and scripts that do not make use of one or more of these text style properties in written text can conform using only the properties that exist for that combination of language and script.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#text-spacing",
            "note": "- Content is not required to use these text spacing values. The requirement is to ensure that when a user overrides the authored text spacing, content or functionality is not lost.\n\n- Writing systems for some languages use different text spacing settings, such as paragraph start indent. Authors are encouraged to follow locally available guidance for improving readability and legibility of text in their writing system.",
            "conditions": NaN
          },
          {
            "id": "1.4.13 Content on Hover or Focus",
            "description": "Where receiving and then removing pointer hover or keyboard focus triggers additional content to become visible and then hidden, the following are true:",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#content-on-hover-or-focus",
            "note": "- Examples of additional content controlled by the user agent include browser tooltips created through use of the HTML title attribute [HTML].\n\n- Custom tooltips, sub-menus, and other nonmodal popups that display on hover and focus are examples of additional content covered by this criterion.\n\n- This criterion applies to content that appears in addition to the triggering component itself. Since hidden components that are made visible on keyboard focus (such as links used to skip to another part of a page) do not present additional content they are not covered by this criterion.",
            "conditions": "Dismissible\nA mechanism is available to dismiss the additional content without moving pointer hover or keyboard focus, unless the additional content communicates an input error or does not obscure or replace other content;\n\nHoverable\nIf pointer hover can trigger the additional content, then the pointer can be moved over the additional content without the additional content disappearing;\n\nPersistent\nThe additional content remains visible until the hover or focus trigger is removed, the user dismisses it, or its information is no longer valid.\n\nException: The visual presentation of the additional content is controlled by the user agent and is not modified by the author."
          }
        ]
      }
    ]
  },
  {
    "principle": "2. Operable",
    "description": "User interface components and navigation must be operable.",
    "guidelines": [
      {
        "id": "2.1 Keyboard Accessible",
        "description": "Make all functionality available from a keyboard.",
        "understand": "https://www.w3.org/WAI/WCAG22/Understanding/keyboard-accessible.html",
        "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#keyboard-accessible",
        "successCriteria": [
          {
            "id": "2.1.1 Keyboard",
            "description": "All functionality of the content is operable through a keyboard interface without requiring specific timings for individual keystrokes, except where the underlying function requires input that depends on the path of the user's movement and not just the endpoints.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#keyboard",
            "note": "- This exception relates to the underlying function, not the input technique. For example, if using handwriting to enter text, the input technique (handwriting) requires path-dependent input but the underlying function (text input) does not.\n\n- This does not forbid and should not discourage providing mouse input or other input methods in addition to keyboard operation.",
            "conditions": NaN
          },
          {
            "id": "2.1.2 No Keyboard Trap",
            "description": "If keyboard focus can be moved to a component of the page using a keyboard interface, then focus can be moved away from that component using only a keyboard interface, and, if it requires more than unmodified arrow or tab keys or other standard exit methods, the user is advised of the method for moving focus away.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#no-keyboard-trap",
            "note": "Since any content that does not meet this success criterion can interfere with a user's ability to use the whole page, all content on the web page (whether it is used to meet other success criteria or not) must meet this success criterion. See Conformance Requirement 5: Non-Interference.",
            "conditions": NaN
          },
          {
            "id": "2.1.3 Keyboard (No Exception)",
            "description": "All functionality of the content is operable through a keyboard interface without requiring specific timings for individual keystrokes.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/keyboard-no-exception.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#keyboard-no-exception",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.1.4 Character Key Shortcuts",
            "description": "If a keyboard shortcut is implemented in content using only letter (including upper- and lower-case letters), punctuation, number, or symbol characters, then at least one of the following is true:",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#character-key-shortcuts",
            "note": NaN,
            "conditions": "Turn off\nA mechanism is available to turn the shortcut off;\n\nRemap\nA mechanism is available to remap the shortcut to include one or more non-printable keyboard keys (e.g., Ctrl, Alt);\n\nActive only on focus\nThe keyboard shortcut for a user interface component is only active when that component has focus."
          }
        ]
      },
      {
        "id": "2.2 Enough Time",
        "description": "Provide users enough time to read and use content.",
        "understand": "https://www.w3.org/WAI/WCAG22/Understanding/enough-time.html",
        "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#enough-time",
        "successCriteria": [
          {
            "id": "2.2.1 Timing Adjustable",
            "description": "For each time limit that is set by the content, at least one of the following is true:",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#timing-adjustable",
            "note": "This success criterion helps ensure that users can complete tasks without unexpected changes in content or context that are a result of a time limit. This success criterion should be considered in conjunction with Success Criterion 3.2.1, which puts limits on changes of content or context as a result of user action.",
            "conditions": "Turn off\nThe user is allowed to turn off the time limit before encountering it; or\n\nAdjust\nThe user is allowed to adjust the time limit before encountering it over a wide range that is at least ten times the length of the default setting; or\n\nExtend\nThe user is warned before time expires and given at least 20 seconds to extend the time limit with a simple action (for example, \"press the space bar\"), and the user is allowed to extend the time limit at least ten times; or\n\nReal-time Exception\nThe time limit is a required part of a real-time event (for example, an auction), and no alternative to the time limit is possible; or\n\nEssential Exception\nThe time limit is essential and extending it would invalidate the activity; or\n\n20 Hour Exception\nThe time limit is longer than 20 hours."
          },
          {
            "id": "2.2.2 Pause, Stop, Hide",
            "description": "For moving, blinking, scrolling, or auto-updating information, all of the following are true:",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#pause-stop-hide",
            "note": "- For requirements related to flickering or flashing content, refer to Guideline 2.3.\n\n- Since any content that does not meet this success criterion can interfere with a user's ability to use the whole page, all content on the web page (whether it is used to meet other success criteria or not) must meet this success criterion. See Conformance Requirement 5: Non-Interference.\n\n- Content that is updated periodically by software or that is streamed to the user agent is not required to preserve or present information that is generated or received between the initiation of the pause and resuming presentation, as this may not be technically possible, and in many situations could be misleading to do so.\n\n- An animation that occurs as part of a preload phase or similar situation can be considered essential if interaction cannot occur during that phase for all users and if not indicating progress could confuse users or cause them to think that content was frozen or broken.",
            "conditions": "Moving, blinking, scrolling\nFor any moving, blinking or scrolling information that (1) starts automatically, (2) lasts more than five seconds, and (3) is presented in parallel with other content, there is a mechanism for the user to pause, stop, or hide it unless the movement, blinking, or scrolling is part of an activity where it is essential; and\n\nAuto-updating\nFor any auto-updating information that (1) starts automatically and (2) is presented in parallel with other content, there is a mechanism for the user to pause, stop, or hide it or to control the frequency of the update unless the auto-updating is part of an activity where it is essential."
          },
          {
            "id": "2.2.3 No Timing",
            "description": "Timing is not an essential part of the event or activity presented by the content, except for non-interactive synchronized media and real-time events.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/no-timing.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#no-timing",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.2.4 Interruptions",
            "description": "Interruptions can be postponed or suppressed by the user, except interruptions involving an emergency.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/interruptions.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#interruptions",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.2.5 Re-authenticating",
            "description": "When an authenticated session expires, the user can continue the activity without loss of data after re-authenticating.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/re-authenticating.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#re-authenticating",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.2.6 Timeouts",
            "description": "Users are warned of the duration of any user inactivity that could cause data loss, unless the data is preserved for more than 20 hours when the user does not take any actions.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/timeouts.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#timeouts",
            "note": "Privacy regulations may require explicit user consent before user identification has been authenticated and before user data is preserved. In cases where the user is a minor, explicit consent may not be solicited in most jurisdictions, countries or regions. Consultation with privacy professionals and legal counsel is advised when considering data preservation as an approach to satisfy this success criterion.",
            "conditions": NaN
          }
        ]
      },
      {
        "id": "2.3 Seizures and Physical Reactions",
        "description": "Do not design content in a way that is known to cause seizures or physical reactions.",
        "understand": "https://www.w3.org/WAI/WCAG22/Understanding/seizures-and-physical-reactions.html",
        "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#seizures-and-physical-reactions",
        "successCriteria": [
          {
            "id": "2.3.1 Three Flashes or Below Threshold",
            "description": "Web pages do not contain anything that flashes more than three times in any one second period, or the flash is below the general flash and red flash thresholds.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#three-flashes-or-below-threshold",
            "note": "Since any content that does not meet this success criterion can interfere with a user's ability to use the whole page, all content on the web page (whether it is used to meet other success criteria or not) must meet this success criterion. See Conformance Requirement 5: Non-Interference.",
            "conditions": NaN
          },
          {
            "id": "2.3.2 Three Flashes",
            "description": "Web pages do not contain anything that flashes more than three times in any one second period.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/three-flashes.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#three-flashes",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.3.3 Animation from Interactions",
            "description": "Motion animation triggered by interaction can be disabled, unless the animation is essential to the functionality or the information being conveyed.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#animation-from-interactions",
            "note": NaN,
            "conditions": NaN
          }
        ]
      },
      {
        "id": "2.4 Navigable",
        "description": "Provide ways to help users navigate, find content, and determine where they are.",
        "understand": "https://www.w3.org/WAI/WCAG22/Understanding/navigable.html",
        "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#navigable",
        "successCriteria": [
          {
            "id": "2.4.1 Bypass Blocks",
            "description": "A mechanism is available to bypass blocks of content that are repeated on multiple web pages.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#bypass-blocks",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.4.2 Page Titled",
            "description": "Web pages have titles that describe topic or purpose.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#page-titled",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.4.3 Focus Order",
            "description": "If a web page can be navigated sequentially and the navigation sequences affect meaning or operation, focusable components receive focus in an order that preserves meaning and operability.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#focus-order",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.4.4 Link Purpose (In Context)",
            "description": "The purpose of each link can be determined from the link text alone or from the link text together with its programmatically determined link context, except where the purpose of the link would be ambiguous to users in general.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#link-purpose-in-context",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.4.5 Multiple Ways",
            "description": "More than one way is available to locate a web page within a set of web pages except where the web page is the result of, or a step in, a process.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/multiple-ways.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#multiple-ways",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.4.6 Headings and Labels",
            "description": "Headings and labels describe topic or purpose.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#headings-and-labels",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.4.7 Focus Visible",
            "description": "Any keyboard operable user interface has a mode of operation where the keyboard focus indicator is visible.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#focus-visible",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.4.8 Location",
            "description": "Information about the user's location within a set of web pages is available.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/location.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#location",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.4.9 Link Purpose (Link Only)",
            "description": "A mechanism is available to allow the purpose of each link to be identified from link text alone, except where the purpose of the link would be ambiguous to users in general.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-link-only.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#link-purpose-link-only",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.4.10 Section Headings",
            "description": "Section headings are used to organize the content.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/section-headings.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#section-headings",
            "note": "- \"Heading\" is used in its general sense and includes titles and other ways to add a heading to different types of content.\n\n- This success criterion covers sections within writing, not user interface components. User interface components are covered under Success Criterion 4.1.2.",
            "conditions": NaN
          },
          {
            "id": "2.4.11 Focus Not Obscured (Minimum)",
            "description": "When a user interface component receives keyboard focus, the component is not entirely hidden due to author-created content.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#focus-not-obscured-minimum",
            "note": "- Where content in a configurable interface can be repositioned by the user, then only the initial positions of user-movable content are considered for testing and conformance of this success criterion.\n\n- Content opened by the user may obscure the component receiving focus. If the user can reveal the focused component without advancing the keyboard focus, the component with focus is not considered visually hidden due to author-created content.",
            "conditions": NaN
          },
          {
            "id": "2.4.12 Focus Not Obscured (Enhanced)",
            "description": "When a user interface component receives keyboard focus, no part of the component is hidden by author-created content.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-enhanced.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#focus-not-obscured-enhanced",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.4.13 Focus Appearance",
            "description": "When the keyboard focus indicator is visible, an area of the focus indicator meets all the following:\n\n- is at least as large as the area of a 2 CSS pixel thick perimeter of the unfocused component or sub-component, and\n- has a contrast ratio of at least 3:1 between the same pixels in the focused and unfocused states.\n\nExceptions:\n\n- The focus indicator is determined by the user agent and cannot be adjusted by the author, or\n- The focus indicator and the indicator's background color are not modified by the author.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#focus-appearance",
            "note": "- What is perceived as the user interface component or sub-component (to determine the perimeter) depends on its visual presentation. The visual presentation includes the component's visible content, border, and component-specific background. It does not include shadow and glow effects outside the component's content, background, or border.\n\n- Examples of sub-components that may receive a focus indicator are menu items in an opened drop-down menu, or focusable cells in a grid.\n\n- Contrast calculations can be based on colors defined within the technology (such as HTML, CSS, and SVG). Pixels modified by user agent resolution enhancements and anti-aliasing can be ignored.",
            "conditions": NaN
          }
        ]
      },
      {
        "id": "2.5 Input Modalities",
        "description": "Make it easier for users to operate functionality through various inputs beyond keyboard.",
        "understand": "https://www.w3.org/WAI/WCAG22/Understanding/input-modalities.html",
        "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#input-modalities",
        "successCriteria": [
          {
            "id": "2.5.1 Pointer Gestures",
            "description": "All functionality that uses multipoint or path-based gestures for operation can be operated with a single pointer without a path-based gesture, unless a multipoint or path-based gesture is essential.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#pointer-gestures",
            "note": "This requirement applies to web content that interprets pointer actions (i.e., this does not apply to actions that are required to operate the user agent or assistive technology).",
            "conditions": NaN
          },
          {
            "id": "2.5.2 Pointer Cancellation",
            "description": "For functionality that can be operated using a single pointer, at least one of the following is true:",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#pointer-cancellation",
            "note": "- Functions that emulate a keyboard or numeric keypad key press are considered essential.\n\n- This requirement applies to web content that interprets pointer actions (i.e., this does not apply to actions that are required to operate the user agent or assistive technology).",
            "conditions": "No Down-Event\nThe down-event of the pointer is not used to execute any part of the function;\n\nAbort or Undo\nCompletion of the function is on the up-event, and a mechanism is available to abort the function before completion or to undo the function after completion;\n\nUp Reversal\nThe up-event reverses any outcome of the preceding down-event;\n\nEssential\nCompleting the function on the down-event is essential."
          },
          {
            "id": "2.5.3 Label in Name",
            "description": "For user interface components with labels that include text or images of text, the name contains the text that is presented visually.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#label-in-name",
            "note": "A best practice is to have the text of the label at the start of the name.",
            "conditions": NaN
          },
          {
            "id": "2.5.4 Motion Actuation",
            "description": "Functionality that can be operated by device motion or user motion can also be operated by user interface components and responding to the motion can be disabled to prevent accidental actuation, except when:",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/motion-actuation.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#motion-actuation",
            "note": NaN,
            "conditions": "Supported Interface\nThe motion is used to operate functionality through an accessibility supported interface;\n\nEssential\nThe motion is essential for the function and doing so would invalidate the activity."
          },
          {
            "id": "2.5.5 Target Size (Enhanced)",
            "description": "The size of the target for pointer inputs is at least 44 by 44 CSS pixels except when:",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#target-size-enhanced",
            "note": NaN,
            "conditions": "Equivalent\nThe target is available through an equivalent link or control on the same page that is at least 44 by 44 CSS pixels;\n\nInline\nThe target is in a sentence or block of text;\n\nUser Agent Control\nThe size of the target is determined by the user agent and is not modified by the author;\n\nEssential\nA particular presentation of the target is essential to the information being conveyed."
          },
          {
            "id": "2.5.6 Concurrent Input Mechanisms",
            "description": "Web content does not restrict use of input modalities available on a platform except where the restriction is essential, required to ensure the security of the content, or required to respect user settings.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/concurrent-input-mechanisms.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#concurrent-input-mechanisms",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "2.5.7 Dragging Movements",
            "description": "All functionality that uses a dragging movement for operation can be achieved by a single pointer without dragging, unless dragging is essential or the functionality is determined by the user agent and not modified by the author.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#dragging-movements",
            "note": "This requirement applies to web content that interprets pointer actions (i.e., this does not apply to actions that are required to operate the user agent or assistive technology).",
            "conditions": NaN
          },
          {
            "id": "2.5.8 Target Size (Minimum)",
            "description": "The size of the target for pointer inputs is at least 24 by 24 CSS pixels, except when:",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#target-size-minimum",
            "note": "- Targets that allow for values to be selected spatially based on position within the target are considered one target for the purpose of the success criterion. Examples include sliders, color pickers displaying a gradient of colors, or editable areas where you position the cursor.\n\n- For inline targets the line-height should be interpreted as perpendicular to the flow of text. For example, in a language displayed vertically, the line-height would be horizontal.",
            "conditions": "Spacing\nUndersized targets (those less than 24 by 24 CSS pixels) are positioned so that if a 24 CSS pixel diameter circle is centered on the bounding box of each, the circles do not intersect another target or the circle for another undersized target;\n\nEquivalent\nThe function can be achieved through a different control on the same page that meets this criterion;\n\nInline\nThe target is in a sentence or its size is otherwise constrained by the line-height of non-target text;\n\nUser Agent Control\nThe size of the target is determined by the user agent and is not modified by the author;\n\nEssential\nA particular presentation of the target is essential or is legally required for the information being conveyed."
          }
        ]
      }
    ]
  },
  {
    "principle": "3. Understandable",
    "description": "Information and the operation of the user interface must be understandable.",
    "guidelines": [
      {
        "id": "3.1 Readable",
        "description": "Make text content readable and understandable.",
        "understand": "https://www.w3.org/WAI/WCAG22/Understanding/readable.html",
        "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#readable",
        "successCriteria": [
          {
            "id": "3.1.1 Language of Page",
            "description": "The default human language of each web page can be programmatically determined.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#language-of-page",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "3.1.2 Language of Parts",
            "description": "The human language of each passage or phrase in the content can be programmatically determined except for proper names, technical terms, words of indeterminate language, and words or phrases that have become part of the vernacular of the immediately surrounding text.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#language-of-parts",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "3.1.3 Unusual Words",
            "description": "A mechanism is available for identifying specific definitions of words or phrases used in an unusual or restricted way, including idioms and jargon.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/unusual-words.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#unusual-words",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "3.1.4 Abbreviations",
            "description": "A mechanism for identifying the expanded form or meaning of abbreviations is available.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/abbreviations.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#abbreviations",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "3.1.5 Reading Level",
            "description": "When text requires reading ability more advanced than the lower secondary education level after removal of proper names and titles, supplemental content, or a version that does not require reading ability more advanced than the lower secondary education level, is available.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#reading-level",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "3.1.6 Pronunciation",
            "description": "A mechanism is available for identifying specific pronunciation of words where meaning of the words, in context, is ambiguous without knowing the pronunciation.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/pronunciation.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#pronunciation",
            "note": NaN,
            "conditions": NaN
          }
        ]
      },
      {
        "id": "3.2 Predictable",
        "description": "Make web pages appear and operate in predictable ways.",
        "understand": "https://www.w3.org/WAI/WCAG22/Understanding/predictable.html",
        "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#predictable",
        "successCriteria": [
          {
            "id": "3.2.1 On Focus",
            "description": "When any user interface component receives focus, it does not initiate a change of context.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/on-focus.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#on-focus",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "3.2.2 On Input",
            "description": "Changing the setting of any user interface component does not automatically cause a change of context unless the user has been advised of the behavior before using the component.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/on-input.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#on-input",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "3.2.3 Consistent Navigation",
            "description": "Navigational mechanisms that are repeated on multiple web pages within a set of web pages occur in the same relative order each time they are repeated, unless a change is initiated by the user.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#consistent-navigation",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "3.2.4 Consistent Identification",
            "description": "Components that have the same functionality within a set of web pages are identified consistently.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#consistent-identification",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "3.2.5 Change on Request",
            "description": "Changes of context are initiated only by user request or a mechanism is available to turn off such changes.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/change-on-request.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#change-on-request",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "3.2.6 Consistent Help",
            "description": "If a web page contains any of the following help mechanisms, and those mechanisms are repeated on multiple web pages within a set of web pages, they occur in the same order relative to other page content, unless a change is initiated by the user:\n\n- Human contact details;\n- Human contact mechanism;\n- Self-help option;\n- A fully automated contact mechanism.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#consistent-help",
            "note": "- Help mechanisms may be provided directly on the page, or may be provided via a direct link to a different page containing the information.\n\n- For this success criterion, \"the same order relative to other page content\" can be thought of as how the content is ordered when the page is serialized. The visual position of a help mechanism is likely to be consistent across pages for the same page variation (e.g., CSS break-point). The user can initiate a change, such as changing the page's zoom or orientation, which may trigger a different page variation. This criterion is concerned with relative order across pages displayed in the same page variation (e.g., same zoom level and orientation).",
            "conditions": NaN
          }
        ]
      },
      {
        "id": "3.3 Input Assistance",
        "description": "Help users avoid and correct mistakes.",
        "understand": "https://www.w3.org/WAI/WCAG22/Understanding/input-assistance.html",
        "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#input-assistance",
        "successCriteria": [
          {
            "id": "3.3.1 Error Identification",
            "description": "If an input error is automatically detected, the item that is in error is identified and the error is described to the user in text.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#error-identification",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "3.3.2 Labels or Instructions",
            "description": "Labels or instructions are provided when content requires user input.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#labels-or-instructions",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "3.3.3 Error Suggestion",
            "description": "If an input error is automatically detected and suggestions for correction are known, then the suggestions are provided to the user, unless it would jeopardize the security or purpose of the content.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#error-suggestion",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "3.3.4 Error Prevention (Legal, Financial, Data)",
            "description": "For web pages that cause legal commitments or financial transactions for the user to occur, that modify or delete user-controllable data in data storage systems, or that submit user test responses, at least one of the following is true:",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#error-prevention-legal-financial-data",
            "note": NaN,
            "conditions": "Reversible\nSubmissions are reversible.\n\nChecked\nData entered by the user is checked for input errors and the user is provided an opportunity to correct them.\nConfirmed\n\nA mechanism is available for reviewing, confirming, and correcting information before finalizing the submission."
          },
          {
            "id": "3.3.5 Help",
            "description": "Context-sensitive help is available.",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/help.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#help",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "3.3.6 Error Prevention (All)",
            "description": "For web pages that require the user to submit information, at least one of the following is true:",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-all.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#error-prevention-all",
            "note": NaN,
            "conditions": "Reversible\nSubmissions are reversible.\n\nChecked\nData entered by the user is checked for input errors and the user is provided an opportunity to correct them.\n\nConfirmed\nA mechanism is available for reviewing, confirming, and correcting information before finalizing the submission."
          },
          {
            "id": "3.3.7 Redundant Entry",
            "description": "Information previously entered by or provided to the user that is required to be entered again in the same process is either:\n\n- auto-populated, or\n- available for the user to select.\n\nExcept when:\n\n- re-entering the information is essential,\n- the information is required to ensure the security of the content, or\n- previously entered information is no longer valid.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#redundant-entry",
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "3.3.8 Accessible Authentication (Minimum)",
            "description": "A cognitive function test (such as remembering a password or solving a puzzle) is not required for any step in an authentication process unless that step provides at least one of the following:",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#accessible-authentication-minimum",
            "note": "- \"Object recognition\" and \"Personal content\" may be represented by images, video, or audio.\n\n- Examples of mechanisms that satisfy this criterion include:\n   a) support for password entry by password managers to reduce memory need, and\n   b) copy and paste to reduce the cognitive burden of re-typing.",
            "conditions": "Alternative\nAnother authentication method that does not rely on a cognitive function test.\n\nMechanism\nA mechanism is available to assist the user in completing the cognitive function test.\n\nObject Recognition\nThe cognitive function test is to recognize objects.\n\nPersonal Content\nThe cognitive function test is to identify non-text content the user provided to the website."
          },
          {
            "id": "3.3.9 Accessible Authentication (Enhanced)",
            "description": "A cognitive function test (such as remembering a password or solving a puzzle) is not required for any step in an authentication process unless that step provides at least one of the following:",
            "level": "Level AAA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-enhanced.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#accessible-authentication-enhanced",
            "note": NaN,
            "conditions": "Alternative\nAnother authentication method that does not rely on a cognitive function test.\n\nMechanism\nA mechanism is available to assist the user in completing the cognitive function test."
          }
        ]
      }
    ]
  },
  {
    "principle": "4. Robust",
    "description": "Content must be robust enough that it can be interpreted by a wide variety of user agents, including assistive technologies.",
    "guidelines": [
      {
        "id": "4.1 Compatible",
        "description": "Maximize compatibility with current and future user agents, including assistive technologies.",
        "understand": "https://www.w3.org/WAI/WCAG22/Understanding/compatible.html",
        "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#compatible",
        "successCriteria": [
          {
            "id": "4.1.1 Parsing (Obsolete and removed)",
            "description": NaN,
            "level": NaN,
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/parsing.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#parsing",
            "note": "This criterion was originally adopted to address problems that assistive technology had directly parsing HTML. Assistive technology no longer has any need to directly parse HTML. Consequently, these problems either no longer exist or are addressed by other criteria. This criterion no longer has utility and is removed.",
            "conditions": NaN
          },
          {
            "id": "4.1.2 Name, Role, Value",
            "description": "For all user interface components (including but not limited to: form elements, links and components generated by scripts), the name and role can be programmatically determined; states, properties, and values that can be set by the user can be programmatically set; and notification of changes to these items is available to user agents, including assistive technologies.",
            "level": "Level A",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#name-role-value",
            "note": "This success criterion is primarily for web authors who develop or script their own user interface components. For example, standard HTML controls already meet this success criterion when used according to specification.",
            "conditions": NaN
          },
          {
            "id": "4.1.3 Status Messages",
            "description": "In content implemented using markup languages, status messages can be programmatically determined through role or properties such that they can be presented to the user by assistive technologies without receiving focus.",
            "level": "Level AA",
            "understand": "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html",
            "howToMeet": "https://www.w3.org/WAI/WCAG22/quickref/#status-messages",
            "note": NaN,
            "conditions": NaN
          }
        ]
      }
    ]
  },
  {
    "principle": "5. Conformance",
    "description": "This section lists requirements for conformance to WCAG 2.2. It also gives information about how to make conformance claims, which are optional. Finally, it describes what it means to be accessibility supported, since only accessibility-supported ways of using technologies can be relied upon for conformance. Understanding Conformance includes further explanation of the accessibility-supported concept.",
    "guidelines": [
      {
        "id": "5.1 Interpreting Normative Requirements",
        "description": "The main content of WCAG 2.2 is normative and defines requirements that impact conformance claims. Introductory material, appendices, sections marked as \"non-normative\", diagrams, examples, and notes are informative (non-normative). Non-normative material provides advisory information to help interpret the guidelines but does not create requirements that impact a conformance claim.\n\nThe key words MAY, MUST, MUST NOT, NOT RECOMMENDED, RECOMMENDED, SHOULD, and SHOULD NOT are to be interpreted as described in [RFC2119].",
        "understand": NaN,
        "howToMeet": NaN,
        "successCriteria": []
      },
      {
        "id": "5.2 Conformance Requirements",
        "description": "In order for a web page to conform to WCAG 2.2, all of the following conformance requirements must be satisfied:",
        "understand": NaN,
        "howToMeet": NaN,
        "successCriteria": [
          {
            "id": "5.2.1 Conformance Level",
            "description": "One of the following levels of conformance is met in full.\n\n- For Level A conformance (the minimum level of conformance), the web page satisfies all the Level A success criteria, or a conforming alternate version is provided.\n\n- For Level AA conformance, the web page satisfies all the Level A and Level AA success criteria, or a Level AA conforming alternate version is provided.\n\n- For Level AAA conformance, the web page satisfies all the Level A, Level AA and Level AAA success criteria, or a Level AAA conforming alternate version is provided.",
            "level": NaN,
            "understand": NaN,
            "howToMeet": NaN,
            "note": "- Although conformance can only be achieved at the stated levels, authors are encouraged to report (in their claim) any progress toward meeting success criteria from all levels beyond the achieved level of conformance.\n\n- It is not recommended that Level AAA conformance be required as a general policy for entire sites because it is not possible to satisfy all Level AAA success criteria for some content.",
            "conditions": NaN
          },
          {
            "id": "5.2.2 Full pages",
            "description": "Conformance (and conformance level) is for full web page(s) only, and cannot be achieved if part of a web page is excluded.",
            "level": NaN,
            "understand": NaN,
            "howToMeet": NaN,
            "note": "- For the purpose of determining conformance, alternatives to part of a page's content are considered part of the page when the alternatives can be obtained directly from the page, e.g., a long description or an alternative presentation of a video.\n\n- Authors of web pages that cannot conform due to content outside of the author's control may consider a Statement of Partial Conformance.\n\n- A full page includes each variation of the page that is automatically presented by the page for various screen sizes (e.g. variations in a responsive web page). Each of these variations needs to conform (or needs to have a conforming alternate version) in order for the entire page to conform.",
            "conditions": NaN
          },
          {
            "id": "5.2.3 Complete processes",
            "description": "When a web page is one of a series of web pages presenting a process (i.e., a sequence of steps that need to be completed in order to accomplish an activity), all web pages in the process conform at the specified level or better. (Conformance is not possible at a particular level if any page in the process does not conform at that level or better.)",
            "level": NaN,
            "understand": NaN,
            "howToMeet": NaN,
            "note": "An online store has a series of pages that are used to select and purchase products. All pages in the series from start to finish (checkout) conform in order for any page that is part of the process to conform.",
            "conditions": NaN
          },
          {
            "id": "5.2.4 Only Accessibility-Supported Ways of Using Technologies",
            "description": "Only accessibility-supported ways of using technologies are relied upon to satisfy the success criteria. Any information or functionality that is provided in a way that is not accessibility supported is also available in a way that is accessibility supported. (See Understanding accessibility support.)",
            "level": NaN,
            "understand": NaN,
            "howToMeet": NaN,
            "note": NaN,
            "conditions": NaN
          },
          {
            "id": "5.2.5 Non-Interference",
            "description": "If technologies are used in a way that is not accessibility supported, or if they are used in a non-conforming way, then they do not block the ability of users to access the rest of the page. In addition, the web page as a whole continues to meet the conformance requirements under each of the following conditions:\n\n- when any technology that is not relied upon is turned on in a user agent,\n- when any technology that is not relied upon is turned off in a user agent, and\n- when any technology that is not relied upon is not supported by a user agent\n\nIn addition, the following success criteria apply to all content on the page, including content that is not otherwise relied upon to meet conformance, because failure to meet them could interfere with any use of the page:\n\n- 1.4.2 - Audio Control,\n- 2.1.2 - No Keyboard Trap,\n- 2.3.1 - Three Flashes or Below Threshold, and\n- 2.2.2 - Pause, Stop, Hide.",
            "level": NaN,
            "understand": NaN,
            "howToMeet": NaN,
            "note": "If a page cannot conform (for example, a conformance test page or an example page), it cannot be included in the scope of conformance or in a conformance claim.",
            "conditions": NaN
          }
        ]
      },
      {
        "id": "5.3 Conformance Claims (Optional)",
        "description": "Conformance is defined only for web pages. However, a conformance claim may be made to cover one page, a series of pages, or multiple related web pages.",
        "understand": NaN,
        "howToMeet": NaN,
        "successCriteria": [
          {
            "id": "5.3.1 Required Components of a Conformance Claim",
            "description": "Conformance claims are not required. Authors can conform to WCAG 2.2 without making a claim. However, if a conformance claim is made, then the conformance claim must include the following information:\n\n- Date of the claim\n- Guidelines title, version and URI \"Web Content Accessibility Guidelines 2.2 at https://www.w3.org/TR/WCAG22/\"\n- Conformance level satisfied: (Level A, AA or AAA)\n- A concise description of the web pages, such as a list of URIs for which the claim is made, including whether subdomains are included in the claim.\n- A list of the web content technologies relied upon.",
            "level": NaN,
            "understand": NaN,
            "howToMeet": NaN,
            "note": "- The web pages may be described by list or by an expression that describes all of the URIs included in the claim.\n\n- Web-based products that do not have a URI prior to installation on the customer's website may have a statement that the product would conform when installed.\n\n- If a conformance logo is used, it would constitute a claim and must be accompanied by the required components of a conformance claim listed above.",
            "conditions": NaN
          },
          {
            "id": "5.3.2 Optional Components of a Conformance Claim",
            "description": "In addition to the required components of a conformance claim above, consider providing additional information to assist users. Recommended additional information includes:\n\n- A list of success criteria beyond the level of conformance claimed that have been met. This information should be provided in a form that users can use, preferably machine-readable metadata.\n- A list of the specific technologies that are \" used but not relied upon.\"\n- A list of user agents, including assistive technologies that were used to test the content.\n- A list of specific accessibility characteristics of the content, provided in machine-readable metadata.\n- Information about any additional steps taken that go beyond the success criteria to enhance accessibility.\n- A machine-readable metadata version of the list of specific technologies that are relied upon.\n- A machine-readable metadata version of the conformance claim.",
            "level": NaN,
            "understand": NaN,
            "howToMeet": NaN,
            "note": "- Refer to Understanding Conformance Claims for more information and example conformance claims.\n\n- Refer to Understanding Metadata for more information about the use of metadata in conformance claims.",
            "conditions": NaN
          }
        ]
      },
      {
        "id": "5.4 Statement of Partial Conformance - Third Party Content",
        "description": "\nWeb pages that will later have additional content added can use a 'statement of partial conformance'. For example, an email program, a blog, an article that allows users to add comments, or applications supporting user-contributed content. Another example would be a page, such as a portal or news site, composed of content aggregated from multiple contributors, or sites that automatically insert content from other sources over time, such as when advertisements are inserted dynamically.\n\nIn these cases, it is not possible to know at the time of original posting what the uncontrolled content of the pages will be. It is important to note that the uncontrolled content can affect the accessibility of the controlled content as well. Two options are available:\n\n1. A determination of conformance can be made based on best knowledge. If a page of this type is monitored and repaired (non-conforming content is removed or brought into conformance) within two business days, then a determination or claim of conformance can be made since, except for errors in externally contributed content which are corrected or removed when encountered, the page conforms. No conformance claim can be made if it is not possible to monitor or correct non-conforming content;\n\nOR\n\n2. A \"statement of partial conformance\" may be made that the page does not conform, but could conform if certain parts were removed. The form of that statement would be, \"This page does not conform, but would conform to WCAG 2.2 at level X if the following parts from uncontrolled sources were removed.\" In addition, the following would also be true of uncontrolled content that is described in the statement of partial conformance:\n\n- It is not content that is under the author's control.\nI- t is described in a way that users can identify (e.g., they cannot be described as \"all parts that we do not control\" unless they are clearly marked as such.)",
        "understand": NaN,
        "howToMeet": NaN,
        "successCriteria": []
      },
      {
        "id": "5.5 Statement of Partial Conformance - Language",
        "description": "A \"statement of partial conformance due to language\" may be made when the page does not conform, but would conform if accessibility support existed for (all of) the language(s) used on the page. The form of that statement would be, \"This page does not conform, but would conform to WCAG 2.2 at level X if accessibility support existed for the following language(s):",
        "understand": NaN,
        "howToMeet": NaN,
        "successCriteria": []
      },
      {
        "id": "5.6 Privacy Considerations",
        "description": "This section is non-normative.\n\nSuccess criteria within this specification which the Working Group has identified possible implications for privacy, either by providing protections for end users or which are important for website providers to take in to consideration when implementing features designed to protect user privacy, are listed below. This list reflects the current understanding of the Working Group but other Success criteria may have privacy implications that the Working Group is not aware of at the time of publishing.\n\nSuccess criteria within this specification that may relate to privacy are:\n\n- 2.2.6 Timeouts (AAA)\n- 3.3.7 Redundant Entry (A)",
        "understand": NaN,
        "howToMeet": NaN,
        "successCriteria": []
      },
      {
        "id": "5.7 Security Considerations",
        "description": "\nThis section is non-normative.\n\nSuccess criteria within this specification which the Working Group has identified possible implications for security, either by providing protections for end users or which are important for website providers to take in to consideration when implementing features designed to protect user security, are listed below. This list reflects the current understanding of the Working Group but other Success criteria may have security implications that the Working Group is not aware of at the time of publishing.\n\nSuccess criteria within this specification that may relate to security are:\n\n- 1.1.1 Non-text Content (A)\n- 1.3.5 Identify Input Purpose (AA)\n- 1.4.7 Low or No Background Audio (AAA)\n- 2.2.1 Timing Adjustable (A)\n- 2.2.5 Re-authenticating (AAA)\n- 2.2.6 Timeouts (AAA)\n- 2.5.6 Concurrent Input Mechanisms (AAA)\n- 3.3.3 Error Suggestion (AA)\n- 3.3.7 Redundant Entry (A)\n- 3.3.8 Accessible Authentication (Minimum) (AA)\n- 3.3.9 Accessible Authentication (Enhanced) (AAA)",
        "understand": NaN,
        "howToMeet": NaN,
        "successCriteria": []
      }
    ]
  }
];