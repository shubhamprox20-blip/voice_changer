import os
import sys
import traceback

# =========================
# INPUT / OUTPUT
# =========================

input_audio = os.path.abspath(sys.argv[1])
output_audio = os.path.abspath(sys.argv[2])

print("=================================")
print("INPUT AUDIO:")
print(input_audio)

print("OUTPUT AUDIO:")
print(output_audio)
print("=================================")

# =========================
# APPLIO ROOT
# =========================

APPLIO_PATH = r"C:\pinokio\api\applio.git\app"

# =========================
# ADD APPLIO TO PYTHON PATH
# =========================

sys.path.append(APPLIO_PATH)

# =========================
# CHANGE DIRECTORY
# =========================

os.chdir(APPLIO_PATH)

print("CURRENT DIRECTORY:")
print(os.getcwd())

# =========================
# IMPORT VOICE CONVERTER
# =========================

from rvc.infer.infer import VoiceConverter

# =========================
# CREATE CONVERTER
# =========================

print("Creating VoiceConverter...")

vc = VoiceConverter()

print("VoiceConverter created!")

# =========================
# MODEL PATHS
# =========================

model_path = r"C:\pinokio\api\applio.git\app\logs\ananya_500e_4500s.pth"

index_path = r"C:\pinokio\api\applio.git\app\logs\ananya.index"

print("MODEL PATH:")
print(model_path)

print("INDEX PATH:")
print(index_path)

# =========================
# CHECK FILES
# =========================

if not os.path.exists(model_path):

    print("MODEL FILE NOT FOUND!")
    sys.exit(1)

if not os.path.exists(index_path):

    print("INDEX FILE NOT FOUND!")
    sys.exit(1)

if not os.path.exists(input_audio):

    print("INPUT AUDIO NOT FOUND!")
    sys.exit(1)

# =========================
# RUN CONVERSION
# =========================

try:

    print("=================================")
    print("STARTING VOICE CONVERSION...")
    print("=================================")

    vc.convert_audio(

        audio_input_path=input_audio,
        audio_output_path=output_audio,

        model_path=model_path,
        index_path=index_path,

        pitch=0,

        f0_method="rmvpe",

        index_rate=0.75,

        volume_envelope=1,

        protect=0.5,

        hop_length=128,

        split_audio=False,

        f0_autotune=False,

        embedder_model="contentvec",

        clean_audio=True,

        clean_strength=0.5,

        export_format="WAV"

    )

    print("=================================")
    print("VOICE CONVERSION SUCCESSFUL!")
    print("=================================")

    print("OUTPUT SAVED:")
    print(output_audio)

except Exception as e:

    print("=================================")
    print("FULL ERROR TRACEBACK")
    print("=================================")

    traceback.print_exc()

    sys.exit(1)