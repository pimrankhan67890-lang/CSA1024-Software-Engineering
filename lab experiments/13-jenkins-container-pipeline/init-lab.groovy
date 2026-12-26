import jenkins.model.Jenkins
import hudson.security.SecurityRealm
import hudson.security.AuthorizationStrategy
import hudson.plugins.git.GitSCM
import hudson.plugins.git.UserRemoteConfig
import hudson.plugins.git.BranchSpec
import org.jenkinsci.plugins.workflow.job.WorkflowJob
import org.jenkinsci.plugins.workflow.cps.CpsScmFlowDefinition

// This bootstrap is only for the isolated, loopback-only verification container.
def server = Jenkins.get()
server.setSecurityRealm(SecurityRealm.NO_AUTHENTICATION)
server.setAuthorizationStrategy(AuthorizationStrategy.UNSECURED)
server.save()
def scm = new GitSCM(
    [new UserRemoteConfig("file:///source", null, null, null)],
    [new BranchSpec(System.getenv("LAB_COMMIT"))],
    false, [], null, null, [])
def definition = new CpsScmFlowDefinition(scm, "lab experiments/13-jenkins-container-pipeline/Jenkinsfile")
definition.setLightweight(false)
def job = server.getItem("lab-pipeline") ?: server.createProject(WorkflowJob, "lab-pipeline")
job.setDefinition(definition)
job.save()
job.scheduleBuild2(0)
