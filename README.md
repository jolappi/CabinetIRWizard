# Cabinet IR Wizard

Mobile-friendly browser tool for capturing a guitar speaker cabinet response and exporting a minimum-phase WAV impulse response.

## Live app

https://jolappi.github.io/CabinetIRWizard/

The app runs fully in the browser. Audio is processed locally and is not uploaded to a server.

For iPhone measurements, use a second device to play pink noise over Bluetooth while the iPhone records the cabinet. Select **Noise from another device** before starting, and the app only uses the microphone.

To play the noise from a DAW or another player through the amp and cabinet, download the 60-second `pinknoise.wav` from the app (mono, 48 kHz, about -20 dBFS RMS).

After a measurement the result shows an estimated resonance frequency: the highest peak of the measured response between 50 and 250 Hz. It shows – when the response has no peak in that range. The Measure step's spectrum then shows the averaged response with the resonance marked. With the phone 2–5 cm from the cone it is close to the speaker's resonance in the cabinet. Through a solid-state power amp the peak sits at or somewhat above the actual resonance; a tube amp shows it more clearly. Treat it as an estimate.

Tone alterations in the Export step add an approximate EQ to the saved file: the tone of a common microphone, the Mesa Boogie V-EQ (the classic V-curve of the five-band graphic EQ), or both. **Open your own IR to modify** loads an existing IR instead of a measurement; the first channel is used and the file is saved as mono 48 kHz. The alterations are added to the file name, for example `my-cab-SM57-V-EQ.wav`.

**Add IRs to the blend** mixes one or more IRs into the measured or opened one; several files can be selected at once. Each IR has its own slider, and the shown share is its part of the whole blend. It also works without a measurement or a microphone: **Modify or blend existing IRs** in the first step opens the Export step, and the first selected file becomes the first IR. The start and polarity of the added IRs are matched to the first IR, which also sets the length. By default all IRs are first made equally loud, with the same measure as Normalize loudness. Choose **As is** to keep the levels they have. The added IRs and their shares are added to the file name, for example `my-cab-mix33-other-cab-mix33-third-cab.wav`.

Level when saving: Normalize loudness scales every IR so that pink noise (80 Hz-16 kHz) played through it has the same power, so IRs of different cabinets play about equally loud with a guitar. The peak differs from IR to IR and never exceeds 0 dBFS. Maximize sets the peak to 0 dBFS. Original level keeps the level of the IR and only lowers it if the peak would exceed 0 dBFS; an unaltered measurement peaks at about -0.7 dBFS.
