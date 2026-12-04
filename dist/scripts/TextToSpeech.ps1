param(
    [Parameter(Mandatory = $true)]
    [string]$OutputPath
)

$Message = $env:TTS_MESSAGE
if ([string]::IsNullOrWhiteSpace($Message)) { exit 0 }

Add-Type -AssemblyName System.Speech
$speak = New-Object System.Speech.Synthesis.SpeechSynthesizer
$speak.SetOutputToWaveFile($OutputPath)
$speak.Speak($Message)
$speak.Dispose()